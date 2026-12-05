import { afterEach, describe, expect, it, vi } from 'vitest';
const db = vi.hoisted(() => ({ query: vi.fn(), configured: true }));
vi.mock('@/lib/admin/banco', () => ({ bancoConfigurado: () => db.configured, consultar: db.query }));
import { aggregateRoyale, ERDAVIA_ROYALE_KEY, readRoyale, summarizeRoyale, syncRoyale, type RoyaleRow } from './erdavia-royale';
import { MissingConfiguration } from './providers';
import { demoRoyale } from './demo';
afterEach(() => { vi.unstubAllEnvs(); vi.unstubAllGlobals(); vi.clearAllMocks(); db.configured = true; });

const DAY = 86400; const now = 1_800_000_000;
const royale = () => { vi.stubEnv('ERDAVIA_ROYALE_UGS_PROJECT_ID', 'roy-proj'); vi.stubEnv('ERDAVIA_ROYALE_UGS_ENVIRONMENT_ID', 'roy-env'); vi.stubEnv('ERDAVIA_ROYALE_UGS_KEY_ID', 'roy-key'); vi.stubEnv('ERDAVIA_ROYALE_UGS_SECRET', 'roy-secret'); };
const row = (record: unknown): RoyaleRow => ({ createdAt: now, lastLoginAt: now, linked: false, summary: summarizeRoyale(record) });

describe('registro erdavia_royale_telemetria_v1', () => {
  it('lê o contrato e trata o registro como dado não confiável', () => {
    expect(summarizeRoyale({ v: 1, ver: '0.1.1', first: now, onb: { setup: [now, now + 60], tutorial: [now + 60, 0], royale: 'x' }, real: now + 700, days: [0, 1, 1, -2, 3, 99, 'a'], matches: 12, seconds: 1840,
      places: [3, 2, 1, -2, 'x'], heroes: { 'hero.knight.brann': 9, 'cast.witch': 3, 'NOME COM ESPAÇO': 3, vazio: 0 }, trophies: 64, notif: 1 })).toEqual({
      first: now, ver: '0.1.1', onb: { setup: 60, tutorial: null, royale: null, name: null, road: null },
      real: true, days: [0, 1, 3], matches: 12, seconds: 1840, places: [3, 2, 1, 0, 0, 0, 0, 0], heroes: { 'hero.knight.brann': 9, 'cast.witch': 3 }, trophies: 64, notif: 1,
    });
    expect(summarizeRoyale({ first: now, ver: '<script>' })?.ver).toBe('');
    expect(summarizeRoyale(undefined)).toBeNull(); expect(summarizeRoyale({ first: 'ontem' })).toBeNull();
  });
  it('funil, retenção D1/D7/D30, ativos, partidas, colocações, heróis, ligas, versões e notificação', () => {
    const steps = (k: number) => Object.fromEntries(['setup', 'tutorial', 'royale', 'name', 'road'].slice(0, k).map((s) => [s, [now - 40 * DAY, now - 40 * DAY + 60]]));
    const s = aggregateRoyale([
      row({ ver: '0.1.1', first: now - 40 * DAY, onb: steps(5), real: 1, days: [0, 1, 7, 30, 40], matches: 10, seconds: 1800, places: [5, 5, 0, 0, 0, 0, 0, 0], heroes: { 'cast.witch': 8, 'cast.cleric': 2 }, trophies: 2500, notif: 1 }),
      row({ ver: '0.1.0', first: now - 9 * DAY, onb: steps(3), days: [0, 5] }),
      row({ ver: '0.1.1', first: now - 2 * DAY, onb: steps(5), real: 1, days: [0, 1], matches: 2, seconds: 400, places: [0, 0, 0, 0, 0, 0, 0, 2], heroes: { 'cast.cleric': 2 }, trophies: 310 }),
      row({ first: now - 3600, onb: steps(1), days: [0] }),
      { createdAt: now, lastLoginAt: now, linked: false, summary: null },
    ], now, { read: 4, failed: 0, pending: 0 });
    expect(s).toMatchObject({ total: 5, players: 4, recent: 2, retention: { d1: [2, 3], d7: [1, 2], d30: [1, 1] }, active: { dau: 2, wau: 4 }, heroPicks: 12, notif: { players: 1, opens: 1, returned: 3 } });
    expect(s.funnel.map((f) => [f.id, f.count, f.base])).toEqual([['first', 4, 4], ['setup', 4, 4], ['tutorial', 3, 4], ['royale', 3, 4], ['name', 2, 4], ['road', 2, 4], ['real', 2, 4], ['d1', 2, 3], ['d7', 1, 2], ['d30', 1, 1]]);
    expect(s.matches).toEqual({ total: 12, players: 2, perPlayerMedian: 10, durationAvg: 2200 / 12 });
    expect(s.places).toEqual([5, 5, 0, 0, 0, 0, 0, 2]);
    expect(s.heroes).toEqual([{ hero: 'cast.witch', picks: 8 }, { hero: 'cast.cleric', picks: 4 }]);
    expect(s.leagues.map((l) => l.players)).toEqual([0, 1, 0, 0, 0, 0, 0, 1]);
    expect(s.leagues.map((l) => l.league)).toEqual(['Ferro', 'Bronze', 'Prata', 'Ouro', 'Rubi', 'Orbe', 'Lenda', 'Mestre']);
    expect(s.versions).toEqual([{ ver: '0.1.1', players: 2 }, { ver: 'sem versão', players: 1 }, { ver: '0.1.0', players: 1 }]);
    expect(s.onboardingSeconds[0]).toEqual({ id: 'setup', label: 'Idade e carregamento', median: 60 });
  });
  it('o exemplo passa pelo mesmo resumo e agregador', () => { expect(demoRoyale().data?.players).toBe(260); });
});

describe('coleta do Erdavia Royale, separada do Wars e do Morvelio', () => {
  it('as variáveis do Wars não ligam o Royale', async () => {
    vi.stubEnv('ERDAVIA_UGS_PROJECT_ID', 'wars'); vi.stubEnv('ERDAVIA_UGS_ENVIRONMENT_ID', 'env'); vi.stubEnv('ERDAVIA_UGS_KEY_ID', 'k'); vi.stubEnv('ERDAVIA_UGS_SECRET', 's');
    const fetchMock = vi.fn(); vi.stubGlobal('fetch', fetchMock);
    await expect(syncRoyale(now * 1000)).rejects.toThrow(/ERDAVIA_ROYALE_UGS_PROJECT_ID/);
    await expect(syncRoyale(now * 1000)).rejects.toBeInstanceOf(MissingConfiguration);
    expect(fetchMock).not.toHaveBeenCalled();
  });
  it('lê o item Default do jogador no projeto do Royale, grava só em tabelas do Royale e sem ids', async () => {
    royale();
    db.query.mockImplementation(async (sql: string) => (sql.startsWith('SELECT created_at') ? [{ created_at: now, last_login_at: now, linked: false, summary: { ...summarizeRoyale({ first: now, days: [0] }), rule: 1 } }, { created_at: now, last_login_at: now, linked: false, summary: { rule: 1 } }] : []));
    const urls: string[] = [];
    const fetchMock = vi.fn(async (url: string) => {
      urls.push(url);
      if (url.includes('/player-identity/')) return Response.json({ results: [{ id: 'player-a', createdAt: String(now) }, { id: 'player-b', createdAt: String(now) }] });
      return Response.json({ results: url.includes('player-a') ? [{ key: ERDAVIA_ROYALE_KEY, value: { first: now, days: [0] } }] : [] });
    });
    vi.stubGlobal('fetch', fetchMock);
    expect(await syncRoyale(now * 1000)).toMatchObject({ total: 2, read: 2, failed: 0 });
    expect(urls[0]).toBe('https://services.api.unity.com/player-identity/v1/projects/roy-proj/users?limit=1000');
    expect(urls).toContain(`https://services.api.unity.com/cloud-save/v1/data/projects/roy-proj/environments/roy-env/players/player-a/items?keys=${ERDAVIA_ROYALE_KEY}`);
    expect((fetchMock.mock.calls[0] as unknown as [string, RequestInit])[1].headers).toEqual({ Authorization: `Basic ${Buffer.from('roy-key:roy-secret').toString('base64')}` });
    const sqls = db.query.mock.calls.map((c) => String(c[0]));
    expect(sqls.every((q) => !q.includes('morvelio') && !/erdavia_(accounts|snapshots)/.test(q))).toBe(true);
    expect(sqls.some((q) => q.startsWith('INSERT INTO erdavia_royale_snapshots'))).toBe(true);
    for (const c of db.query.mock.calls) expect(JSON.stringify(c[1] ?? [])).not.toMatch(/player-/);
    const snapshot = JSON.parse((db.query.mock.calls.find((c) => String(c[0]).startsWith('INSERT INTO erdavia_royale_snapshots'))![1] as string[])[1]!);
    expect(snapshot).toMatchObject({ total: 2, players: 1 });
  });
  it('a página lê o último snapshot ou diz o que falta', async () => {
    db.configured = false; await expect(readRoyale()).rejects.toThrow(/DATABASE_URL/);
    db.configured = true; db.query.mockResolvedValueOnce([]); await expect(readRoyale()).rejects.toThrow(/ERDAVIA_ROYALE_UGS/);
    royale(); db.query.mockResolvedValueOnce([]); await expect(readRoyale()).rejects.toThrow(/primeira coleta/);
    expect(String(db.query.mock.calls[0]![0])).toContain('FROM erdavia_royale_snapshots');
  });
});
