import { dateInZone, shiftDate } from './dates';
import { collect, readCloudItems, readSnapshot, ugsConfig, type Collector } from './unity';
import type { Daily } from './types';

/**
 * Telemetria do Erdavia Dungeons, separada do Wars, do Royale e do Morvelio: outro projeto do Unity, outras variáveis,
 * outras tabelas, outro sal. O jogo grava um registro por conta no Cloud Save (contrato em erdavia-dungeons/docs/TELEMETRIA.md §3);
 * o site guarda só o resumo anônimo desse registro e mostra agregados.
 */
export const ERDAVIA_DUNGEONS_KEY = 'erdavia_dungeons_telemetria_v1';
/**
 * Suba quando mudar a regra do resumo: a coleta seguinte relê todos os registros (e gasta a cota de leituras do Unity).
 * `play` entrou sem subir: só a 1.0.2 do jogo manda esses campos, e quem a abre é relido pelo login novo.
 */
export const ERDAVIA_DUNGEONS_RULE = 1;
const DAY = 86400;
const MAX_DAY = 60;
/** Passos do onboarding na ordem do jogo (EdOnboarding.Step sem o Done), com o nome que o contrato usa. */
export const DUNGEONS_ONBOARDING: Array<[string, string]> = [['setup', 'Idade e carregamento'], ['demo', 'Masmorra demonstrativa'], ['name', 'Nome da conta']];
/** Resultado de cada corrida, na ordem de `outcomes` no registro. */
export const OUTCOMES = ['Vencida no tempo', 'Fora do tempo', 'Abandonada'];
/** Faixas da maior chave vencida; a última não tem teto. */
export const KEY_BANDS: Array<[string, number, number]> = [['Nenhuma +1 no tempo', 0, 0], ['+1 a +4', 1, 4], ['+5 a +9', 5, 9], ['+10 a +14', 10, 14], ['+15 ou mais', 15, Infinity]];

/** Onde a pessoa para (contrato §3, jogo 1.0.2 em diante). `cuts`: fechou em segundo plano, fechou com o jogo na tela. `open.where`: 0 na tela, 1 em segundo plano, 2 já contada em `cuts` e `stops`. */
export type DungeonsPlay = { begun: number; resumed: number; cuts: number[]; stops: Record<string, number>; open: { at: string; where: number } | null };
/** Resumo anônimo de uma conta: o registro do jogo já validado, sem nada que identifique o jogador. */
export type DungeonsSummary = {
  first: number; ver: string; onb: Record<string, number | null>; real: boolean; days: number[];
  runs: number; seconds: number; outcomes: number[]; keyMax: number;
  dungeons: Record<string, number>; heroes: Record<string, number>; notif: number; gifts: number; review: [number, number];
  /** Falta nos registros de versões do jogo anteriores à 1.0.2. */
  play?: DungeonsPlay | undefined;
};
export type DungeonsRow = { createdAt: number; lastLoginAt: number; linked: boolean; summary: DungeonsSummary | null };
export type DungeonsSnapshot = {
  takenAt: string; total: number; read: number; pending: number; failed: number;
  players: number; recent: number; newPerDay: Daily[];
  active: { dau: number; wau: number };
  funnel: Array<{ id: string; label: string; count: number; base: number }>;
  onboardingSeconds: Array<{ id: string; label: string; median: number | null }>;
  retention: { d1: [number, number]; d7: [number, number]; d30: [number, number] };
  runs: { total: number; players: number; perPlayerMedian: number | null; durationAvg: number | null };
  outcomes: number[];
  keys: Array<{ band: string; players: number }>;
  dungeons: Array<{ id: string; runs: number }>; dungeonRuns: number;
  heroes: Array<{ hero: string; picks: number }>; heroPicks: number;
  versions: Array<{ ver: string; players: number }>;
  notif: { players: number; opens: number; returned: number };
  gifts: { players: number; total: number };
  review: { asked: number; yes: number; players: number };
  /** Falta nos retratos gravados antes de o site ler estes campos. */
  stops?: { players: number; begun: number; resumed: number; cuts: number[]; gone: number; goneOnScreen: number; total: number; places: Array<{ at: string; stops: number; gone: number }> };
};

const n = (v: unknown, max = 1e9) => { const x = Math.trunc(Number(v)); return Number.isFinite(x) && x > 0 ? Math.min(x, max) : 0; };
const obj = (v: unknown) => (v && typeof v === 'object' && !Array.isArray(v) ? v as Record<string, unknown> : {});
const arr = (v: unknown, length: number, max: number) => Array.from({ length }, (_, i) => n((Array.isArray(v) ? v : [])[i], max));
// shortcut: no máximo 64 ids por mapa, para um cliente adulterado não inchar o banco; subir se o jogo passar disso
const ids = (v: unknown) => Object.fromEntries(Object.entries(obj(v)).filter(([k]) => /^[a-z0-9_.]{1,40}$/.test(k)).map(([k, x]) => [k, n(x, 1e5)]).filter(([, x]) => x).slice(0, 64));
const play = (r: Record<string, unknown>): DungeonsPlay | undefined => {
  if (!('begun' in r)) return undefined;
  const open = obj(r.open); const at = `${open.dungeon}.${n(open.map, 99)}`;
  return { begun: n(r.begun, 1e5), resumed: n(r.resumed, 1e5), cuts: arr(r.cuts, 2, 1e5), stops: ids(r.stops), open: open.dungeon && /^[a-z0-9_.]{1,40}$/.test(at) ? { at, where: n(open.where, 2) } : null };
};
/** Lê o registro do jogo como dado não confiável (o cliente escreve): números fora da faixa viram 0, chaves estranhas somem. */
export function summarizeDungeons(record: unknown): DungeonsSummary | null {
  const r = obj(record);
  const first = n(r.first, 4e9);
  if (!first) return null;
  const onb = Object.fromEntries(DUNGEONS_ONBOARDING.map(([id]) => {
    const [start, end] = Array.isArray(obj(r.onb)[id]) ? (obj(r.onb)[id] as unknown[]).map((x) => n(x, 4e9)) : [0, 0];
    return [id, end ? (start && end >= start ? end - start : 0) : null];
  }));
  const [asked, yes] = arr(r.review, 2, 1e3);
  return {
    first, ver: typeof r.ver === 'string' && /^[0-9A-Za-z._-]{1,20}$/.test(r.ver) ? r.ver : '', onb, real: n(r.real, 4e9) > 0,
    days: [...new Set((Array.isArray(r.days) ? r.days : []).map((d) => Math.trunc(Number(d))).filter((d) => d >= 0 && d <= MAX_DAY))].sort((a, b) => a - b),
    runs: n(r.runs, 1e5), seconds: n(r.seconds, 1e8), outcomes: arr(r.outcomes, 3, 1e5), keyMax: n(r.keyMax, 1e3),
    dungeons: ids(r.dungeons), heroes: ids(r.heroes), notif: n(r.notif, 1e5), gifts: n(r.gifts, 1e3), review: [asked!, Math.min(yes!, asked!)], play: play(r),
  };
}

const median = (values: number[]) => { const s = [...values].sort((a, b) => a - b); return s.length ? s[Math.floor(s.length / 2)]! : null; }; // mediana superior, como no Wars
const count = <K>(keys: K[]) => { const m = new Map<K, number>(); for (const k of keys) m.set(k, (m.get(k) ?? 0) + 1); return m; };
const sum = (maps: Array<Record<string, number>>) => { const m = new Map<string, number>(); for (const x of maps) for (const [k, v] of Object.entries(x)) m.set(k, (m.get(k) ?? 0) + v); return m; };
const top = (m: Map<string, number>) => [...m].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, 15);
/** Uma corrida em aberto só conta como parada depois de um dia sem login; antes disso a pessoa pode estar jogando. */
function stopsOf(rows: DungeonsRow[], now: number): NonNullable<DungeonsSnapshot['stops']> {
  const ps = rows.flatMap((r) => (r.summary?.play ? [{ ...r.summary.play, away: now - r.lastLoginAt > DAY }] : []));
  const left = ps.flatMap((p) => (p.away && p.open && p.open.where !== 2 ? [p.open] : []));
  const gone = count(left.map((o) => o.at));
  const places = sum([...ps.map((p) => p.stops), ...left.map((o) => ({ [o.at]: 1 }))]);
  return {
    players: ps.length, begun: ps.reduce((a, p) => a + p.begun, 0), resumed: ps.reduce((a, p) => a + p.resumed, 0), cuts: [0, 1].map((i) => ps.reduce((a, p) => a + p.cuts[i]!, 0)),
    gone: left.length, goneOnScreen: left.filter((o) => o.where === 0).length, total: [...places.values()].reduce((a, v) => a + v, 0),
    places: top(places).map(([at, stops]) => ({ at, stops, gone: gone.get(at) ?? 0 })),
  };
}
export function aggregateDungeons(rows: DungeonsRow[], now: number, run: { read: number; failed: number; pending: number }): DungeonsSnapshot {
  const ps = rows.flatMap((r) => (r.summary ? [r.summary] : []));
  const today = dateInZone(new Date(now * 1000));
  const perDay = count(ps.map((p) => dateInZone(new Date(p.first * 1000))));
  const age = (p: DungeonsSummary) => Math.floor((now - p.first) / DAY);
  const back = (d: number) => { const base = ps.filter((p) => age(p) >= d); return [base.filter((p) => p.days.includes(d)).length, base.length] as [number, number]; };
  const d1 = back(1); const d7 = back(7); const d30 = back(30);
  const played = ps.filter((p) => p.runs > 0);
  const totalRuns = played.reduce((a, p) => a + p.runs, 0);
  const dungeons = sum(ps.map((p) => p.dungeons)); const heroes = sum(ps.map((p) => p.heroes));
  const notified = ps.filter((p) => p.notif > 0); const gifted = ps.filter((p) => p.gifts > 0);
  return {
    takenAt: new Date(now * 1000).toISOString(), total: rows.length, ...run,
    players: ps.length, recent: ps.filter((p) => now - p.first <= 7 * DAY).length,
    newPerDay: Array.from({ length: 30 }, (_, i) => { const date = shiftDate(today, i - 29); return { date, value: perDay.get(date) ?? 0 }; }),
    // O dia de cada conta conta a partir da primeira abertura dela (contrato §2), não do calendário.
    active: { dau: ps.filter((p) => p.days.includes(age(p))).length, wau: ps.filter((p) => p.days.some((d) => d <= age(p) && d > age(p) - 7)).length },
    funnel: [
      { id: 'first', label: 'Primeira abertura', count: ps.length, base: ps.length },
      ...DUNGEONS_ONBOARDING.map(([id, label]) => ({ id, label, count: ps.filter((p) => p.onb[id] !== null && p.onb[id] !== undefined).length, base: ps.length })),
      { id: 'real', label: 'Primeira corrida de verdade', count: ps.filter((p) => p.real).length, base: ps.length },
      { id: 'key', label: 'Venceu uma chave +1 ou mais', count: ps.filter((p) => p.keyMax > 0).length, base: ps.length },
      { id: 'd1', label: 'Voltou no dia seguinte', count: d1[0], base: d1[1] },
      { id: 'd7', label: 'Voltou no 7º dia', count: d7[0], base: d7[1] },
      { id: 'd30', label: 'Voltou no 30º dia', count: d30[0], base: d30[1] },
    ],
    onboardingSeconds: DUNGEONS_ONBOARDING.map(([id, label]) => ({ id, label, median: median(ps.flatMap((p) => (p.onb[id] ? [p.onb[id]!] : []))) })),
    retention: { d1, d7, d30 },
    runs: { total: totalRuns, players: played.length, perPlayerMedian: median(played.map((p) => p.runs)), durationAvg: totalRuns ? played.reduce((a, p) => a + p.seconds, 0) / totalRuns : null },
    outcomes: OUTCOMES.map((_, i) => ps.reduce((a, p) => a + p.outcomes[i]!, 0)),
    keys: KEY_BANDS.map(([band, lo, hi]) => ({ band, players: played.filter((p) => p.keyMax >= lo && p.keyMax <= hi).length })),
    dungeons: top(dungeons).map(([id, runs]) => ({ id, runs })), dungeonRuns: [...dungeons.values()].reduce((a, v) => a + v, 0),
    heroes: top(heroes).map(([hero, picks]) => ({ hero, picks })), heroPicks: [...heroes.values()].reduce((a, v) => a + v, 0),
    versions: [...count(ps.map((p) => p.ver || 'sem versão'))].sort((a, b) => b[1] - a[1] || b[0].localeCompare(a[0])).map(([ver, players]) => ({ ver, players })),
    notif: { players: notified.length, opens: notified.reduce((a, p) => a + p.notif, 0), returned: ps.filter((p) => p.days.some((d) => d > 0)).length },
    gifts: { players: gifted.length, total: gifted.reduce((a, p) => a + p.gifts, 0) },
    review: { asked: ps.reduce((a, p) => a + p.review[0], 0), yes: ps.reduce((a, p) => a + p.review[1], 0), players: ps.filter((p) => p.review[0] > 0).length },
    stops: stopsOf(rows, now),
  };
}

const DUNGEONS: Collector<DungeonsSummary | Record<string, never>, DungeonsSnapshot> = {
  ugs: () => ugsConfig(['ERDAVIA_DUNGEONS_UGS_PROJECT_ID', 'ERDAVIA_DUNGEONS_UGS_ENVIRONMENT_ID', 'ERDAVIA_DUNGEONS_UGS_KEY_ID', 'ERDAVIA_DUNGEONS_UGS_SECRET']),
  migration: '013', salt: 'erdavia_dungeons', accounts: 'erdavia_dungeons_accounts', snapshots: 'erdavia_dungeons_snapshots', rule: ERDAVIA_DUNGEONS_RULE,
  waiting: 'Aguardando a primeira coleta diária (07:45 Brasília).',
  nothingRead: 'Nenhum registro lido do Cloud Save do Erdavia Dungeons. Confira o papel Cloud Save Viewer da service account e o id em ERDAVIA_DUNGEONS_UGS_ENVIRONMENT_ID.',
  // Conta sem registro (ainda não subiu nada) vira {} lido, para não ser relida todo dia nem contar como falha.
  read: async (c, id) => summarizeDungeons((await readCloudItems(c, id, [ERDAVIA_DUNGEONS_KEY], ''))[ERDAVIA_DUNGEONS_KEY]) ?? {},
  aggregate: (rows, now, run) => aggregateDungeons(rows.map((r) => ({ ...r, summary: r.summary && 'first' in r.summary ? r.summary as DungeonsSummary : null })), now, run),
};
export const syncDungeons = (nowMs = Date.now()) => collect(DUNGEONS, nowMs);
export const readDungeons = () => readSnapshot<DungeonsSnapshot>(DUNGEONS);
