import { afterEach, describe, expect, it, vi } from 'vitest';
const db = vi.hoisted(() => ({ query: vi.fn(), configured: true }));
vi.mock('@/lib/admin/banco', () => ({ bancoConfigurado: () => db.configured, consultar: db.query }));
import { aggregateErdavia, ERDAVIA_KEY, readErdavia, summarizeErdavia, syncErdavia, type ErdRow } from './erdavia';
import { MissingConfiguration } from './providers';
import { demoErdavia } from './demo';
afterEach(() => { vi.unstubAllEnvs(); vi.unstubAllGlobals(); vi.clearAllMocks(); db.configured = true; });

const DAY = 86400; const now = 1_800_000_000;
const erdavia = () => { vi.stubEnv('ERDAVIA_UGS_PROJECT_ID', 'erd-proj'); vi.stubEnv('ERDAVIA_UGS_ENVIRONMENT_ID', 'erd-env'); vi.stubEnv('ERDAVIA_UGS_KEY_ID', 'erd-key'); vi.stubEnv('ERDAVIA_UGS_SECRET', 'erd-secret'); };
const row = (record: unknown): ErdRow => ({ createdAt: now, lastLoginAt: now, linked: false, summary: summarizeErdavia(record) });

describe('registro erdavia_telemetria_v1', () => {
  it('lê o contrato e trata o registro como dado não confiável', () => {
    expect(summarizeErdavia({ v: 1, first: now, onb: { match1: [now, now + 90], chest1: [now + 100, 0], upgrade: 'x' }, real: now + 900, place: 3, days: [0, 1, 1, -2, 7, 99, 'a'], matches: 4, seconds: 600,
      bot: { '0': [3, 5], abc: [1, 1] }, cards: { cavaleiro: 7, 'NOME COM ESPAÇO': 3, vazio: 0 }, notif: 2 })).toEqual({
      first: now, onb: { match1: 90, chest1: null, upgrade: null, match2: null, chest2: null, name: null, match3: null, chest3: null },
      real: true, place: 3, days: [0, 1, 7], matches: 4, seconds: 600, bot: { '0': [3, 3] }, cards: { cavaleiro: 7 }, notif: 2,
    });
    expect(summarizeErdavia(undefined)).toBeNull(); expect(summarizeErdavia({ first: 'ontem' })).toBeNull();
  });
  it('funil, retenção só entre quem tem idade, partidas, bot, cartas e notificação', () => {
    const steps = (k: number) => Object.fromEntries(['match1', 'chest1', 'upgrade', 'match2', 'chest2', 'name', 'match3', 'chest3'].slice(0, k).map((s) => [s, [now - 9 * DAY, now - 9 * DAY + 60]]));
    const s = aggregateErdavia([
      row({ first: now - 9 * DAY, onb: steps(8), real: 1, place: 2, days: [0, 1, 7], matches: 10, seconds: 1800, bot: { '1': [10, 6] }, cards: { cavaleiro: 30, puglins: 10 }, notif: 1 }),
      row({ first: now - 9 * DAY, onb: steps(3), days: [0] }),
      row({ first: now - 2 * DAY, onb: steps(8), real: 1, days: [0, 1], matches: 2, seconds: 400, bot: { '1': [2, 0], '0': [1, 1] }, cards: { puglins: 5 } }),
      row({ first: now - 3600, onb: steps(1), days: [0] }),
      { createdAt: now, lastLoginAt: now, linked: false, summary: null },
    ], now, { read: 4, failed: 0, pending: 0 });
    expect(s).toMatchObject({ total: 5, players: 4, recent: 2, retention: { d1: [2, 3], d7: [1, 2] }, cardPlays: 45, notif: { players: 1, opens: 1, returned: 2 } });
    expect(s.funnel.map((f) => [f.id, f.count, f.base])).toEqual([['first', 4, 4], ['match1', 4, 4], ['chest1', 3, 4], ['upgrade', 3, 4], ['match2', 2, 4], ['chest2', 2, 4], ['name', 2, 4], ['match3', 2, 4], ['chest3', 2, 4], ['real', 2, 4], ['place2', 1, 4], ['d1', 2, 3], ['d7', 1, 2]]);
    expect(s.matches).toEqual({ total: 12, players: 2, perDayMedian: 10 / 3, durationAvg: 2200 / 12 });
    expect(s.bot).toEqual([{ tier: 0, played: 1, won: 1 }, { tier: 1, played: 12, won: 6 }]);
    expect(s.cards).toEqual([{ card: 'cavaleiro', plays: 30 }, { card: 'puglins', plays: 15 }]);
    expect(s.onboardingSeconds[0]).toEqual({ id: 'match1', label: 'Treino 1', median: 60 });
    expect(JSON.stringify(s)).not.toMatch(/player-/);
  });
  it('o exemplo passa pelo mesmo resumo e agregador', () => { expect(demoErdavia().data?.players).toBe(320); });
});

describe('coleta do Erdavia, separada do Morvelio', () => {
  it('as variáveis do Morvelio não ligam o Erdavia', async () => {
    vi.stubEnv('UGS_PROJECT_ID', 'morv'); vi.stubEnv('UGS_ENVIRONMENT_ID', 'env'); vi.stubEnv('UGS_SERVICE_ACCOUNT_KEY_ID', 'k'); vi.stubEnv('UGS_SERVICE_ACCOUNT_SECRET', 's');
    const fetchMock = vi.fn(); vi.stubGlobal('fetch', fetchMock);
    await expect(syncErdavia(now * 1000)).rejects.toThrow(/ERDAVIA_UGS_PROJECT_ID/);
    await expect(syncErdavia(now * 1000)).rejects.toBeInstanceOf(MissingConfiguration);
    expect(fetchMock).not.toHaveBeenCalled();
  });
  it('lê o item do jogador no projeto do Erdavia, grava só em tabelas do Erdavia e sem ids', async () => {
    erdavia();
    db.query.mockImplementation(async (sql: string) => (sql.startsWith('SELECT created_at') ? [{ created_at: now, last_login_at: now, linked: false, summary: { ...summarizeErdavia({ first: now, days: [0] }), rule: 1 } }, { created_at: now, last_login_at: now, linked: false, summary: { rule: 1 } }] : []));
    const urls: string[] = [];
    const fetchMock = vi.fn(async (url: string) => {
      urls.push(url);
      if (url.includes('/player-identity/')) return Response.json({ results: [{ id: 'player-a', createdAt: String(now) }, { id: 'player-b', createdAt: String(now) }] });
      return Response.json({ results: url.includes('player-a') ? [{ key: ERDAVIA_KEY, value: { first: now, days: [0] } }] : [] });
    });
    vi.stubGlobal('fetch', fetchMock);
    expect(await syncErdavia(now * 1000)).toMatchObject({ total: 2, read: 2, failed: 0 });
    expect(urls[0]).toBe('https://services.api.unity.com/player-identity/v1/projects/erd-proj/users?limit=1000');
    expect(urls).toContain(`https://services.api.unity.com/cloud-save/v1/data/projects/erd-proj/environments/erd-env/players/player-a/items?keys=${ERDAVIA_KEY}`);
    expect((fetchMock.mock.calls[0] as unknown as [string, RequestInit])[1].headers).toEqual({ Authorization: `Basic ${Buffer.from('erd-key:erd-secret').toString('base64')}` });
    const sqls = db.query.mock.calls.map((c) => String(c[0]));
    expect(sqls.every((q) => !q.includes('morvelio'))).toBe(true);
    expect(sqls.some((q) => q.startsWith('INSERT INTO erdavia_snapshots'))).toBe(true);
    for (const c of db.query.mock.calls) expect(JSON.stringify(c[1] ?? [])).not.toMatch(/player-/);
    const snapshot = JSON.parse((db.query.mock.calls.find((c) => String(c[0]).startsWith('INSERT INTO erdavia_snapshots'))![1] as string[])[1]!);
    expect(snapshot).toMatchObject({ total: 2, players: 1 });
  });
  it('a página lê o último snapshot ou diz o que falta', async () => {
    db.configured = false; await expect(readErdavia()).rejects.toThrow(/DATABASE_URL/);
    db.configured = true; db.query.mockResolvedValueOnce([]); await expect(readErdavia()).rejects.toThrow(/ERDAVIA_UGS/);
    erdavia(); db.query.mockResolvedValueOnce([]); await expect(readErdavia()).rejects.toThrow(/primeira coleta/);
    expect(String(db.query.mock.calls[0]![0])).toContain('FROM erdavia_snapshots');
  });
});
