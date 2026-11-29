import { dateInZone, shiftDate } from './dates';
import { collect, readCloudItems, readSnapshot, ugsConfig, type Collector } from './unity';
import type { Daily } from './types';

/**
 * Telemetria do Erdavia Wars, separada do Morvelio: outro projeto do Unity, outras variáveis, outras tabelas, outro sal.
 * O jogo grava um registro por conta no Cloud Save (contrato em erdavia-wars-jogo/docs/erdavia-wars/16_TELEMETRIA.md);
 * o site guarda só o resumo anônimo desse registro e mostra agregados.
 */
export const ERDAVIA_KEY = 'erdavia_telemetria_v1';
/** Suba quando mudar a regra do resumo: a coleta seguinte relê todos os registros. */
export const ERDAVIA_RULE = 1;
const DAY = 86400;
const MAX_DAY = 60;
/** Passos do onboarding na ordem do jogo (ErdOnboardingStep), com o nome que o contrato usa. */
export const ONBOARDING: Array<[string, string]> = [['match1', 'Treino 1'], ['chest1', 'Baú do treino 1'], ['upgrade', 'Melhoria guiada'], ['match2', 'Treino 2'], ['chest2', 'Baú do treino 2'], ['name', 'Nome da conta'], ['match3', 'Treino 3'], ['chest3', 'Baú do treino 3']];

/** Resumo anônimo de uma conta: o registro do jogo já validado, sem nada que identifique o jogador. */
export type ErdSummary = {
  first: number; onb: Record<string, number | null>; real: boolean; place: number; days: number[];
  matches: number; seconds: number; bot: Record<string, [number, number]>; cards: Record<string, number>; notif: number;
};
export type ErdRow = { createdAt: number; lastLoginAt: number; linked: boolean; summary: ErdSummary | null };
export type FunnelStep = { id: string; label: string; count: number; base: number };
export type ErdSnapshot = {
  takenAt: string; total: number; read: number; pending: number; failed: number;
  players: number; recent: number; newPerDay: Daily[];
  funnel: FunnelStep[]; onboardingSeconds: Array<{ id: string; label: string; median: number | null }>;
  retention: { d1: [number, number]; d7: [number, number] };
  matches: { total: number; perDayMedian: number | null; durationAvg: number | null; players: number };
  bot: Array<{ tier: number; played: number; won: number }>;
  cards: Array<{ card: string; plays: number }>; cardPlays: number;
  notif: { players: number; opens: number; returned: number };
};

const n = (v: unknown, max = 1e9) => { const x = Math.trunc(Number(v)); return Number.isFinite(x) && x > 0 ? Math.min(x, max) : 0; };
const obj = (v: unknown) => (v && typeof v === 'object' && !Array.isArray(v) ? v as Record<string, unknown> : {});
/** Lê o registro do jogo como dado não confiável (o cliente escreve): números fora da faixa viram 0, chaves estranhas somem. */
export function summarizeErdavia(record: unknown): ErdSummary | null {
  const r = obj(record);
  const first = n(r.first, 4e9);
  if (!first) return null;
  const onb = Object.fromEntries(ONBOARDING.map(([id]) => {
    const [start, end] = Array.isArray(obj(r.onb)[id]) ? (obj(r.onb)[id] as unknown[]).map((x) => n(x, 4e9)) : [0, 0];
    return [id, end ? (start && end >= start ? end - start : 0) : null];
  }));
  const key = (k: string) => /^[a-z0-9_]{1,40}$/.test(k);
  return {
    first, onb, real: n(r.real, 4e9) > 0, place: Math.max(1, n(r.place, 99)),
    days: [...new Set((Array.isArray(r.days) ? r.days : []).map((d) => Math.trunc(Number(d))).filter((d) => d >= 0 && d <= MAX_DAY))].sort((a, b) => a - b),
    matches: n(r.matches, 1e5), seconds: n(r.seconds, 1e8),
    bot: Object.fromEntries(Object.entries(obj(r.bot)).filter(([k, v]) => /^\d{1,2}$/.test(k) && Array.isArray(v)).map(([k, v]) => { const [p, w] = (v as unknown[]).map((x) => n(x, 1e5)); return [k, [p ?? 0, Math.min(w ?? 0, p ?? 0)] as [number, number]]; })),
    cards: Object.fromEntries(Object.entries(obj(r.cards)).filter(([k]) => key(k)).map(([k, v]) => [k, n(v, 1e6)]).filter(([, v]) => v)),
    notif: n(r.notif, 1e5),
  };
}

const median = (values: number[]) => { const s = [...values].sort((a, b) => a - b); return s.length ? s[Math.floor(s.length / 2)]! : null; }; // mediana superior, como no Morvelio
export function aggregateErdavia(rows: ErdRow[], now: number, run: { read: number; failed: number; pending: number }): ErdSnapshot {
  const ps = rows.flatMap((r) => (r.summary ? [r.summary] : []));
  const today = dateInZone(new Date(now * 1000));
  const perDay = new Map<string, number>();
  for (const p of ps) { const d = dateInZone(new Date(p.first * 1000)); perDay.set(d, (perDay.get(d) ?? 0) + 1); }
  const age = (p: ErdSummary) => Math.floor((now - p.first) / DAY);
  const back = (d: number) => { const base = ps.filter((p) => age(p) >= d); return [base.filter((p) => p.days.includes(d)).length, base.length] as [number, number]; };
  const d1 = back(1); const d7 = back(7);
  const maxPlace = Math.max(1, ...ps.map((p) => p.place));
  const funnel: FunnelStep[] = [
    { id: 'first', label: 'Primeira abertura', count: ps.length, base: ps.length },
    ...ONBOARDING.map(([id, label]) => ({ id, label, count: ps.filter((p) => p.onb[id] !== null && p.onb[id] !== undefined).length, base: ps.length })),
    { id: 'real', label: 'Primeira partida de verdade', count: ps.filter((p) => p.real).length, base: ps.length },
    ...Array.from({ length: maxPlace - 1 }, (_, i) => ({ id: `place${i + 2}`, label: `Chegou ao lugar ${i + 2} da Estrada Real`, count: ps.filter((p) => p.place >= i + 2).length, base: ps.length })),
    { id: 'd1', label: 'Voltou no dia seguinte', count: d1[0], base: d1[1] },
    { id: 'd7', label: 'Voltou no 7º dia', count: d7[0], base: d7[1] },
  ];
  const played = ps.filter((p) => p.matches > 0);
  const totalMatches = played.reduce((a, p) => a + p.matches, 0);
  const bot = new Map<number, [number, number]>();
  for (const p of ps) for (const [k, [pl, w]] of Object.entries(p.bot)) { const t = bot.get(Number(k)) ?? [0, 0]; bot.set(Number(k), [t[0] + pl, t[1] + w]); }
  const cards = new Map<string, number>();
  for (const p of ps) for (const [k, v] of Object.entries(p.cards)) cards.set(k, (cards.get(k) ?? 0) + v);
  const notified = ps.filter((p) => p.notif > 0);
  return {
    takenAt: new Date(now * 1000).toISOString(), total: rows.length, ...run,
    players: ps.length, recent: ps.filter((p) => now - p.first <= 7 * DAY).length,
    newPerDay: Array.from({ length: 30 }, (_, i) => { const date = shiftDate(today, i - 29); return { date, value: perDay.get(date) ?? 0 }; }),
    funnel,
    onboardingSeconds: ONBOARDING.map(([id, label]) => ({ id, label, median: median(ps.flatMap((p) => (p.onb[id] ? [p.onb[id]!] : []))) })),
    retention: { d1, d7 },
    matches: { total: totalMatches, players: played.length, perDayMedian: median(played.map((p) => p.matches / Math.max(1, p.days.length))), durationAvg: totalMatches ? played.reduce((a, p) => a + p.seconds, 0) / totalMatches : null },
    bot: [...bot].sort(([a], [b]) => a - b).map(([tier, [pl, won]]) => ({ tier, played: pl, won })),
    cards: [...cards].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, 10).map(([card, plays]) => ({ card, plays })),
    cardPlays: [...cards.values()].reduce((a, v) => a + v, 0),
    notif: { players: notified.length, opens: notified.reduce((a, p) => a + p.notif, 0), returned: ps.filter((p) => p.days.some((d) => d > 0)).length },
  };
}

const ERDAVIA: Collector<ErdSummary | Record<string, never>, ErdSnapshot> = {
  ugs: () => ugsConfig(['ERDAVIA_UGS_PROJECT_ID', 'ERDAVIA_UGS_ENVIRONMENT_ID', 'ERDAVIA_UGS_KEY_ID', 'ERDAVIA_UGS_SECRET']),
  migration: '011', salt: 'erdavia', accounts: 'erdavia_accounts', snapshots: 'erdavia_snapshots', rule: ERDAVIA_RULE,
  waiting: 'Aguardando a primeira coleta diária (07:00 Brasília).',
  nothingRead: 'Nenhum registro lido do Cloud Save do Erdavia. Confira o papel Cloud Save Viewer da service account e o id em ERDAVIA_UGS_ENVIRONMENT_ID.',
  // Conta sem registro (ainda não subiu nada) vira {} lido, para não ser relida todo dia nem contar como falha.
  read: async (c, id) => summarizeErdavia((await readCloudItems(c, id, [ERDAVIA_KEY], ''))[ERDAVIA_KEY]) ?? {},
  aggregate: (rows, now, run) => aggregateErdavia(rows.map((r) => ({ ...r, summary: r.summary && 'first' in r.summary ? r.summary as ErdSummary : null })), now, run),
};
export const syncErdavia = (nowMs = Date.now()) => collect(ERDAVIA, nowMs);
export const readErdavia = () => readSnapshot<ErdSnapshot>(ERDAVIA);
