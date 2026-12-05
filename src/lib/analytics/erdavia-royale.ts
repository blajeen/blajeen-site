import { dateInZone, shiftDate } from './dates';
import { collect, readCloudItems, readSnapshot, ugsConfig, type Collector } from './unity';
import type { Daily } from './types';

/**
 * Telemetria do Erdavia Royale, separada do Wars e do Morvelio: outro projeto do Unity, outras variáveis, outras tabelas, outro sal.
 * O jogo grava um registro por conta no Cloud Save (contrato em erdavia-royale/docs/online/TELEMETRIA.md §3);
 * o site guarda só o resumo anônimo desse registro e mostra agregados.
 */
export const ERDAVIA_ROYALE_KEY = 'erdavia_royale_telemetria_v1';
/** Suba quando mudar a regra do resumo: a coleta seguinte relê todos os registros. */
export const ERDAVIA_ROYALE_RULE = 1;
const DAY = 86400;
const MAX_DAY = 60;
/** Passos do onboarding na ordem do jogo (ErOnboarding.Step), com o nome que o contrato usa. */
export const ROYALE_ONBOARDING: Array<[string, string]> = [['setup', 'Idade e carregamento'], ['tutorial', 'Tutorial guiado'], ['royale', 'Primeiro Cerco'], ['name', 'Nome da conta'], ['road', 'Trilha de troféus']];
/** Ligas de 300 troféus; a última não tem teto. */
export const LEAGUES = ['Ferro', 'Bronze', 'Prata', 'Ouro', 'Rubi', 'Orbe', 'Lenda', 'Mestre'];
const LEAGUE_SIZE = 300;

/** Resumo anônimo de uma conta: o registro do jogo já validado, sem nada que identifique o jogador. */
export type RoyaleSummary = {
  first: number; ver: string; onb: Record<string, number | null>; real: boolean; days: number[];
  matches: number; seconds: number; places: number[]; heroes: Record<string, number>; trophies: number; notif: number;
};
export type RoyaleRow = { createdAt: number; lastLoginAt: number; linked: boolean; summary: RoyaleSummary | null };
export type RoyaleSnapshot = {
  takenAt: string; total: number; read: number; pending: number; failed: number;
  players: number; recent: number; newPerDay: Daily[];
  active: { dau: number; wau: number };
  funnel: Array<{ id: string; label: string; count: number; base: number }>;
  onboardingSeconds: Array<{ id: string; label: string; median: number | null }>;
  retention: { d1: [number, number]; d7: [number, number]; d30: [number, number] };
  matches: { total: number; players: number; perPlayerMedian: number | null; durationAvg: number | null };
  places: number[];
  heroes: Array<{ hero: string; picks: number }>; heroPicks: number;
  leagues: Array<{ league: string; players: number }>;
  versions: Array<{ ver: string; players: number }>;
  notif: { players: number; opens: number; returned: number };
};

const n = (v: unknown, max = 1e9) => { const x = Math.trunc(Number(v)); return Number.isFinite(x) && x > 0 ? Math.min(x, max) : 0; };
const obj = (v: unknown) => (v && typeof v === 'object' && !Array.isArray(v) ? v as Record<string, unknown> : {});
/** Lê o registro do jogo como dado não confiável (o cliente escreve): números fora da faixa viram 0, chaves estranhas somem. */
export function summarizeRoyale(record: unknown): RoyaleSummary | null {
  const r = obj(record);
  const first = n(r.first, 4e9);
  if (!first) return null;
  const onb = Object.fromEntries(ROYALE_ONBOARDING.map(([id]) => {
    const [start, end] = Array.isArray(obj(r.onb)[id]) ? (obj(r.onb)[id] as unknown[]).map((x) => n(x, 4e9)) : [0, 0];
    return [id, end ? (start && end >= start ? end - start : 0) : null];
  }));
  const places = Array.isArray(r.places) ? r.places : [];
  return {
    first, ver: typeof r.ver === 'string' && /^[0-9A-Za-z._-]{1,20}$/.test(r.ver) ? r.ver : '', onb, real: n(r.real, 4e9) > 0,
    days: [...new Set((Array.isArray(r.days) ? r.days : []).map((d) => Math.trunc(Number(d))).filter((d) => d >= 0 && d <= MAX_DAY))].sort((a, b) => a - b),
    matches: n(r.matches, 1e5), seconds: n(r.seconds, 1e8),
    places: Array.from({ length: 8 }, (_, i) => n(places[i], 1e5)),
    // shortcut: no máximo 64 heróis por registro, para um cliente adulterado não inchar o banco; subir se o elenco passar disso
    heroes: Object.fromEntries(Object.entries(obj(r.heroes)).filter(([k]) => /^[a-z0-9_.]{1,40}$/.test(k)).map(([k, v]) => [k, n(v, 1e5)]).filter(([, v]) => v).slice(0, 64)),
    trophies: n(r.trophies, 1e6), notif: n(r.notif, 1e5),
  };
}

const median = (values: number[]) => { const s = [...values].sort((a, b) => a - b); return s.length ? s[Math.floor(s.length / 2)]! : null; }; // mediana superior, como no Wars
const count = <K>(keys: K[]) => { const m = new Map<K, number>(); for (const k of keys) m.set(k, (m.get(k) ?? 0) + 1); return m; };
export function aggregateRoyale(rows: RoyaleRow[], now: number, run: { read: number; failed: number; pending: number }): RoyaleSnapshot {
  const ps = rows.flatMap((r) => (r.summary ? [r.summary] : []));
  const today = dateInZone(new Date(now * 1000));
  const perDay = count(ps.map((p) => dateInZone(new Date(p.first * 1000))));
  const age = (p: RoyaleSummary) => Math.floor((now - p.first) / DAY);
  const back = (d: number) => { const base = ps.filter((p) => age(p) >= d); return [base.filter((p) => p.days.includes(d)).length, base.length] as [number, number]; };
  const d1 = back(1); const d7 = back(7); const d30 = back(30);
  const played = ps.filter((p) => p.matches > 0);
  const totalMatches = played.reduce((a, p) => a + p.matches, 0);
  const heroes = new Map<string, number>();
  for (const p of ps) for (const [k, v] of Object.entries(p.heroes)) heroes.set(k, (heroes.get(k) ?? 0) + v);
  const leagues = count(played.map((p) => Math.min(LEAGUES.length - 1, Math.floor(p.trophies / LEAGUE_SIZE))));
  const notified = ps.filter((p) => p.notif > 0);
  return {
    takenAt: new Date(now * 1000).toISOString(), total: rows.length, ...run,
    players: ps.length, recent: ps.filter((p) => now - p.first <= 7 * DAY).length,
    newPerDay: Array.from({ length: 30 }, (_, i) => { const date = shiftDate(today, i - 29); return { date, value: perDay.get(date) ?? 0 }; }),
    // O dia de cada conta conta a partir da primeira abertura dela (contrato §2), não do calendário.
    active: { dau: ps.filter((p) => p.days.includes(age(p))).length, wau: ps.filter((p) => p.days.some((d) => d <= age(p) && d > age(p) - 7)).length },
    funnel: [
      { id: 'first', label: 'Primeira abertura', count: ps.length, base: ps.length },
      ...ROYALE_ONBOARDING.map(([id, label]) => ({ id, label, count: ps.filter((p) => p.onb[id] !== null && p.onb[id] !== undefined).length, base: ps.length })),
      { id: 'real', label: 'Primeira partida de verdade', count: ps.filter((p) => p.real).length, base: ps.length },
      { id: 'd1', label: 'Voltou no dia seguinte', count: d1[0], base: d1[1] },
      { id: 'd7', label: 'Voltou no 7º dia', count: d7[0], base: d7[1] },
      { id: 'd30', label: 'Voltou no 30º dia', count: d30[0], base: d30[1] },
    ],
    onboardingSeconds: ROYALE_ONBOARDING.map(([id, label]) => ({ id, label, median: median(ps.flatMap((p) => (p.onb[id] ? [p.onb[id]!] : []))) })),
    retention: { d1, d7, d30 },
    matches: { total: totalMatches, players: played.length, perPlayerMedian: median(played.map((p) => p.matches)), durationAvg: totalMatches ? played.reduce((a, p) => a + p.seconds, 0) / totalMatches : null },
    places: Array.from({ length: 8 }, (_, i) => ps.reduce((a, p) => a + p.places[i]!, 0)),
    heroes: [...heroes].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, 15).map(([hero, picks]) => ({ hero, picks })),
    heroPicks: [...heroes.values()].reduce((a, v) => a + v, 0),
    leagues: LEAGUES.map((league, i) => ({ league, players: leagues.get(i) ?? 0 })),
    versions: [...count(ps.map((p) => p.ver || 'sem versão'))].sort((a, b) => b[1] - a[1] || b[0].localeCompare(a[0])).map(([ver, players]) => ({ ver, players })),
    notif: { players: notified.length, opens: notified.reduce((a, p) => a + p.notif, 0), returned: ps.filter((p) => p.days.some((d) => d > 0)).length },
  };
}

const ROYALE: Collector<RoyaleSummary | Record<string, never>, RoyaleSnapshot> = {
  ugs: () => ugsConfig(['ERDAVIA_ROYALE_UGS_PROJECT_ID', 'ERDAVIA_ROYALE_UGS_ENVIRONMENT_ID', 'ERDAVIA_ROYALE_UGS_KEY_ID', 'ERDAVIA_ROYALE_UGS_SECRET']),
  migration: '012', salt: 'erdavia_royale', accounts: 'erdavia_royale_accounts', snapshots: 'erdavia_royale_snapshots', rule: ERDAVIA_ROYALE_RULE,
  waiting: 'Aguardando a primeira coleta diária (07:15 Brasília).',
  nothingRead: 'Nenhum registro lido do Cloud Save do Erdavia Royale. Confira o papel Cloud Save Viewer da service account e o id em ERDAVIA_ROYALE_UGS_ENVIRONMENT_ID.',
  // Conta sem registro (ainda não subiu nada) vira {} lido, para não ser relida todo dia nem contar como falha.
  read: async (c, id) => summarizeRoyale((await readCloudItems(c, id, [ERDAVIA_ROYALE_KEY], ''))[ERDAVIA_ROYALE_KEY]) ?? {},
  aggregate: (rows, now, run) => aggregateRoyale(rows.map((r) => ({ ...r, summary: r.summary && 'first' in r.summary ? r.summary as RoyaleSummary : null })), now, run),
};
export const syncRoyale = (nowMs = Date.now()) => collect(ROYALE, nowMs);
export const readRoyale = () => readSnapshot<RoyaleSnapshot>(ROYALE);
