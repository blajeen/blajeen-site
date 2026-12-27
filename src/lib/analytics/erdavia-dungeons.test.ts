import { afterEach, describe, expect, it, vi } from 'vitest';
const db = vi.hoisted(() => ({ query: vi.fn(), configured: true }));
vi.mock('@/lib/admin/banco', () => ({ bancoConfigurado: () => db.configured, consultar: db.query }));
import { aggregateDungeons, ERDAVIA_DUNGEONS_KEY, readDungeons, summarizeDungeons, syncDungeons, type DungeonsRow } from './erdavia-dungeons';
import { MissingConfiguration } from './providers';
import { demoDungeons } from './demo';
afterEach(() => { vi.unstubAllEnvs(); vi.unstubAllGlobals(); vi.clearAllMocks(); db.configured = true; });

const DAY = 86400; const now = 1_800_000_000;
const dungeonsEnv = () => { vi.stubEnv('ERDAVIA_DUNGEONS_UGS_PROJECT_ID', 'dun-proj'); vi.stubEnv('ERDAVIA_DUNGEONS_UGS_ENVIRONMENT_ID', 'dun-env'); vi.stubEnv('ERDAVIA_DUNGEONS_UGS_KEY_ID', 'dun-key'); vi.stubEnv('ERDAVIA_DUNGEONS_UGS_SECRET', 'dun-secret'); };
const row = (record: unknown): DungeonsRow => ({ createdAt: now, lastLoginAt: now, linked: false, summary: summarizeDungeons(record) });

describe('registro erdavia_dungeons_telemetria_v1', () => {
  it('lê o contrato e trata o registro como dado não confiável', () => {
    expect(summarizeDungeons({ v: 1, ver: '1.0.0', first: now, onb: { setup: [now, now + 60], demo: [now + 60, 0], name: 'x' }, real: now + 700, days: [0, 1, 1, -2, 3, 99, 'a'],
      runs: 12, seconds: 9840, outcomes: [8, 3, 1, 9], keyMax: 5, dungeons: { ourim: 4, cova: 8, 'NOME RUIM': 2 }, heroes: { 'hero.knight': 12, vazio: 0 }, notif: 1, gifts: 3, review: [1, 4] })).toEqual({
      first: now, ver: '1.0.0', onb: { setup: 60, demo: null, name: null }, real: true, days: [0, 1, 3], runs: 12, seconds: 9840, outcomes: [8, 3, 1], keyMax: 5,
      dungeons: { ourim: 4, cova: 8 }, heroes: { 'hero.knight': 12 }, notif: 1, gifts: 3, review: [1, 1],
    });
    expect(summarizeDungeons({ first: now, ver: '<script>' })?.ver).toBe('');
    expect(summarizeDungeons({ first: now })?.review).toEqual([0, 0]);
    expect(summarizeDungeons(undefined)).toBeNull(); expect(summarizeDungeons({ first: 'ontem' })).toBeNull();
  });
  it('funil, retenção, ativos, corridas, resultados, chaves, masmorras, heróis, presentes e avaliação', () => {
    const steps = (k: number) => Object.fromEntries(['setup', 'demo', 'name'].slice(0, k).map((s) => [s, [now - 40 * DAY, now - 40 * DAY + 60]]));
    const s = aggregateDungeons([
      row({ ver: '1.0.1', first: now - 40 * DAY, onb: steps(3), real: 1, days: [0, 1, 7, 30, 40], runs: 10, seconds: 3000, outcomes: [6, 3, 1], keyMax: 12, dungeons: { cova: 6, ourim: 4 }, heroes: { 'hero.mage': 8, 'hero.knight': 2 }, notif: 1, gifts: 3, review: [1, 1] }),
      row({ ver: '1.0.0', first: now - 9 * DAY, onb: steps(2), days: [0, 5] }),
      row({ ver: '1.0.1', first: now - 2 * DAY, onb: steps(3), real: 1, days: [0, 1], runs: 2, seconds: 600, outcomes: [0, 1, 1], dungeons: { cova: 2 }, heroes: { 'hero.knight': 2 }, review: [1, 0] }),
      row({ first: now - 3600, onb: steps(1), days: [0] }),
      { createdAt: now, lastLoginAt: now, linked: false, summary: null },
    ], now, { read: 4, failed: 0, pending: 0 });
    expect(s).toMatchObject({ total: 5, players: 4, recent: 2, retention: { d1: [2, 3], d7: [1, 2], d30: [1, 1] }, active: { dau: 2, wau: 4 },
      heroPicks: 12, dungeonRuns: 12, notif: { players: 1, opens: 1, returned: 3 }, gifts: { players: 1, total: 3 }, review: { asked: 2, yes: 1, players: 2 } });
    expect(s.funnel.map((f) => [f.id, f.count, f.base])).toEqual([['first', 4, 4], ['setup', 4, 4], ['demo', 3, 4], ['name', 2, 4], ['real', 2, 4], ['key', 1, 4], ['d1', 2, 3], ['d7', 1, 2], ['d30', 1, 1]]);
    expect(s.runs).toEqual({ total: 12, players: 2, perPlayerMedian: 10, durationAvg: 3600 / 12 });
    expect(s.outcomes).toEqual([6, 4, 2]);
    expect(s.keys.map((k) => [k.band, k.players])).toEqual([['Nenhuma +1 no tempo', 1], ['+1 a +4', 0], ['+5 a +9', 0], ['+10 a +14', 1], ['+15 ou mais', 0]]);
    expect(s.dungeons).toEqual([{ id: 'cova', runs: 8 }, { id: 'ourim', runs: 4 }]);
    expect(s.heroes).toEqual([{ hero: 'hero.mage', picks: 8 }, { hero: 'hero.knight', picks: 4 }]);
    expect(s.versions).toEqual([{ ver: '1.0.1', players: 2 }, { ver: 'sem versão', players: 1 }, { ver: '1.0.0', players: 1 }]);
    expect(s.onboardingSeconds[0]).toEqual({ id: 'setup', label: 'Idade e carregamento', median: 60 });
  });
  it('onde param: paradas contadas, corrida em aberto só depois de um dia fora, e versões antigas de fora', () => {
    const play = { begun: 5, resumed: 1, cuts: [2, 1], stops: { 'ourim.2': 3, 'RUIM.1': 9 }, open: { dungeon: 'ourim', key: 0, map: 2, seconds: 90, falls: 1, where: 0 } };
    expect(summarizeDungeons({ first: now, ...play })?.play).toEqual({ begun: 5, resumed: 1, cuts: [2, 1], stops: { 'ourim.2': 3 }, open: { at: 'ourim.2', where: 0 } });
    expect(summarizeDungeons({ first: now, ...play, open: { dungeon: '<b>', map: 1 } })?.play?.open).toBeNull();
    expect(summarizeDungeons({ first: now, ...play, open: null })?.play?.open).toBeNull();
    const seen = (ago: number, extra: object) => ({ ...row({ first: now - 9 * DAY, ...play, ...extra }), lastLoginAt: now - ago });
    const s = aggregateDungeons([
      seen(3 * DAY, {}), // não voltou: conta mais uma em ourim.2
      seen(3600, {}), // pode estar jogando
      seen(3 * DAY, { stops: { 'cova.1': 1 }, open: { dungeon: 'cova', map: 1, where: 2 } }), // já contada
      row({ first: now, runs: 4 }),
    ], now, { read: 4, failed: 0, pending: 0 });
    expect(s.stops).toEqual({ players: 3, begun: 15, resumed: 3, cuts: [6, 3], gone: 1, goneOnScreen: 1, total: 8, places: [{ at: 'ourim.2', stops: 7, gone: 1 }, { at: 'cova.1', stops: 1, gone: 0 }] });
  });
  it('o exemplo passa pelo mesmo resumo e agregador', () => { expect(demoDungeons().data?.players).toBe(240); });
});

describe('coleta do Erdavia Dungeons, separada do Wars, do Royale e do Morvelio', () => {
  it('as variáveis do Royale não ligam o Dungeons', async () => {
    vi.stubEnv('ERDAVIA_ROYALE_UGS_PROJECT_ID', 'roy'); vi.stubEnv('ERDAVIA_ROYALE_UGS_ENVIRONMENT_ID', 'env'); vi.stubEnv('ERDAVIA_ROYALE_UGS_KEY_ID', 'k'); vi.stubEnv('ERDAVIA_ROYALE_UGS_SECRET', 's');
    const fetchMock = vi.fn(); vi.stubGlobal('fetch', fetchMock);
    await expect(syncDungeons(now * 1000)).rejects.toThrow(/ERDAVIA_DUNGEONS_UGS_PROJECT_ID/);
    await expect(syncDungeons(now * 1000)).rejects.toBeInstanceOf(MissingConfiguration);
    expect(fetchMock).not.toHaveBeenCalled();
  });
  it('lê o item Default do jogador no projeto do Dungeons, grava só em tabelas do Dungeons e sem ids', async () => {
    dungeonsEnv();
    db.query.mockImplementation(async (sql: string) => (sql.startsWith('SELECT created_at') ? [{ created_at: now, last_login_at: now, linked: false, summary: { ...summarizeDungeons({ first: now, days: [0] }), rule: 1 } }, { created_at: now, last_login_at: now, linked: false, summary: { rule: 1 } }] : []));
    const urls: string[] = [];
    const fetchMock = vi.fn(async (url: string) => {
      urls.push(url);
      if (url.includes('/player-identity/')) return Response.json({ results: [{ id: 'player-a', createdAt: String(now) }, { id: 'player-b', createdAt: String(now) }] });
      return Response.json({ results: url.includes('player-a') ? [{ key: ERDAVIA_DUNGEONS_KEY, value: { first: now, days: [0] } }] : [] });
    });
    vi.stubGlobal('fetch', fetchMock);
    expect(await syncDungeons(now * 1000)).toMatchObject({ total: 2, read: 2, failed: 0 });
    expect(urls[0]).toBe('https://services.api.unity.com/player-identity/v1/projects/dun-proj/users?limit=1000');
    expect(urls).toContain(`https://services.api.unity.com/cloud-save/v1/data/projects/dun-proj/environments/dun-env/players/player-a/items?keys=${ERDAVIA_DUNGEONS_KEY}`);
    expect((fetchMock.mock.calls[0] as unknown as [string, RequestInit])[1].headers).toEqual({ Authorization: `Basic ${Buffer.from('dun-key:dun-secret').toString('base64')}` });
    const sqls = db.query.mock.calls.map((c) => String(c[0]));
    expect(sqls.every((q) => !q.includes('morvelio') && !q.includes('royale') && !/erdavia_(accounts|snapshots)/.test(q))).toBe(true);
    expect(sqls.some((q) => q.startsWith('INSERT INTO erdavia_dungeons_snapshots'))).toBe(true);
    for (const c of db.query.mock.calls) expect(JSON.stringify(c[1] ?? [])).not.toMatch(/player-/);
    const snapshot = JSON.parse((db.query.mock.calls.find((c) => String(c[0]).startsWith('INSERT INTO erdavia_dungeons_snapshots'))![1] as string[])[1]!);
    expect(snapshot).toMatchObject({ total: 2, players: 1 });
  });
  it('a página lê o último snapshot ou diz o que falta', async () => {
    db.configured = false; await expect(readDungeons()).rejects.toThrow(/DATABASE_URL/);
    db.configured = true; db.query.mockResolvedValueOnce([]); await expect(readDungeons()).rejects.toThrow(/ERDAVIA_DUNGEONS_UGS/);
    dungeonsEnv(); db.query.mockResolvedValueOnce([]); await expect(readDungeons()).rejects.toThrow(/primeira coleta/);
    expect(String(db.query.mock.calls[0]![0])).toContain('FROM erdavia_dungeons_snapshots');
  });
});
