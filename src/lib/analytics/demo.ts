import { dateInZone, shiftDate } from './dates';
import { aggregate, type AccountRow } from './unity';
import { aggregateErdavia, summarizeErdavia, type ErdRow, type ErdSnapshot } from './erdavia';
import { aggregateRoyale, summarizeRoyale, type RoyaleRow, type RoyaleSnapshot } from './erdavia-royale';
import { aggregateDungeons, summarizeDungeons, type DungeonsRow, type DungeonsSnapshot } from './erdavia-dungeons';
import type { Dashboard, Review, Source } from './types';
export function demoDashboard(): Dashboard {
  const now = new Date(); const today = dateInZone(now);
  const ok = <T>(data: T): Source<T> => ({ status: 'ok', data, message: '', checkedAt: now.toISOString() });
  const days = Array.from({ length: 30 }, (_, i) => shiftDate(today, i - 30));
  const reviews: Review[] = Array.from({ length: 28 }, (_, i) => ({ id: `exemplo-${i}`, store: i % 2 ? 'play' : 'apple', rating: i < 4 ? [2, 1, 4, 5][i]! : i < 14 ? 4 : 5, text: i === 0 ? 'Gostei do jogo, mas travou ao voltar para a campanha.' : i === 1 ? 'O jogo fechou no meu aparelho depois da partida.' : 'O combate e a exploração estão muito bons. Quero jogar mais!', date: `${shiftDate(today, -1 - Math.floor(i / 2))}T15:00:00Z`, version: i % 2 ? '1.3.6' : null, language: i % 2 ? 'pt-BR' : null }));
  return { demo: true, crash: ok(days.map((date, i) => ({ date, value: i === 29 ? 1.24 : 0.35 + (i % 7) * 0.09 }))), anr: ok(days.map((date, i) => ({ date, value: i === 29 ? 0.43 : 0.12 + (i % 5) * 0.03 }))), devices: ok([{ model: 'Samsung Galaxy A14', crashes: 18 }, { model: 'Motorola Moto G54', crashes: 12 }, { model: 'Samsung Galaxy A34', crashes: 9 }, { model: 'Xiaomi Redmi Note 12', crashes: 6 }, { model: 'Google Pixel 7', crashes: 3 }]), play: ok(reviews.filter((r) => r.store === 'play')), apple: ok(reviews.filter((r) => r.store === 'apple')), installs: ok({ daily: days.map((date, i) => ({ date, value: 24 + (i * 13 % 63) })), versions: [{ version: '136 (1.3.6)', installs: 724 }, { version: '135 (1.3.5)', installs: 183 }, { version: '134 (1.3.4)', installs: 41 }], versionDate: shiftDate(today, -1) }), unity: ok(demoUnity(now)), history: 'Exemplo fictício para revisão visual. Nenhum número representa o jogo publicado.' };
}
/** Contas inventadas passadas pelo mesmo agregador da coleta real. */
function demoUnity(now: Date) {
  const t = Math.floor(now.getTime() / 1000); const day = 86400;
  const stops = ['J01', 'J02', 'J02', 'J03', 'J04', 'J05', 'J07', 'J07', 'J09', 'J12', 'J18', 'J25', 'J33', 'FIM'];
  const rows: AccountRow[] = Array.from({ length: 840 }, (_, i) => {
    const age = (i * 7919 % 60) * day + (i % 24) * 3600; const linked = i % 5 < 3; const stay = [0, 0, 0.5, 1.2, 2, 4, 8, 15][i % 8]! * day;
    const cerco = i % 3 === 0 ? 1 + (i * 37 % 40) : 0; const campaign = !(cerco && i % 6 === 0);
    return { createdAt: t - age, lastLoginAt: t - age + Math.min(stay, age), linked, summary: linked ? { cloudSave: true, adventurers: 1 + (i % 3 === 0 ? 1 : 0), claimed: campaign ? 1 + (i % 20) : 0, stoppedAt: campaign ? stops[i * 13 % stops.length]! : 'J01', cercoMatches: cerco, gold: 120 + (i * 53 % 4000), gems: i % 4 === 0 ? 0 : 15 + (i * 11 % 300) } : { cloudSave: false, adventurers: 0, claimed: 0, stoppedAt: null, cercoMatches: 0, gold: null, gems: null } };
  });
  return aggregate(rows, t, { read: 214, failed: 0, pending: 0 });
}
/** Erdavia Wars: registros inventados passados pelo mesmo resumo e agregador da coleta real. */
export function demoErdavia(): Source<ErdSnapshot> {
  const now = new Date(); const t = Math.floor(now.getTime() / 1000); const day = 86400;
  const steps = ['match1', 'chest1', 'upgrade', 'match2', 'chest2', 'name', 'match3', 'chest3'];
  const cards = ['cavaleiro', 'atirador_das_ameias', 'servos_de_ossos', 'guerreiros_de_ossos', 'mago_de_ossos', 'puglins', 'saraivada', 'circulo_de_brasa'];
  const rows: ErdRow[] = Array.from({ length: 320 }, (_, i) => {
    const first = t - (i * 7919 % 21) * day - (i % 24) * 3600; const done = Math.min(8, 3 + (i * 13 % 9)); const real = done === 8 && i % 7 !== 0;
    const days = [0, ...(i % 2 ? [1] : []), ...(i % 3 === 0 ? [2, 3] : []), ...(i % 5 === 0 ? [7] : [])].filter((d) => d * day <= t - first);
    const matches = real ? 2 + (i * 11 % 18) : 0;
    const record = { v: 1, first, real: real ? first + 900 : 0, place: real ? 1 + (i * 3 % 4) : 1, days, matches, seconds: matches * (150 + (i % 60)), notif: i % 9 === 0 ? 1 + (i % 3) : 0,
      onb: Object.fromEntries(steps.slice(0, done).map((s, k) => [s, [first + k * 60, first + k * 60 + 20 + (i + k * 17) % 70]])),
      bot: real ? { '0': [3, 3], '1': [matches - 3 > 0 ? matches - 3 : 0, Math.floor((matches - 3 > 0 ? matches - 3 : 0) * 0.55)] } : {},
      cards: real ? Object.fromEntries(cards.map((c, k) => [c, Math.max(0, matches * (8 - k) - (i % 5))])) : {} };
    return { createdAt: first, lastLoginAt: first + days.at(-1)! * day, linked: i % 3 === 0, summary: summarizeErdavia(record) };
  });
  return { status: 'ok', data: aggregateErdavia(rows, t, { read: 41, failed: 0, pending: 0 }), message: '', checkedAt: now.toISOString() };
}
/** Erdavia Royale: registros inventados passados pelo mesmo resumo e agregador da coleta real. */
export function demoRoyale(): Source<RoyaleSnapshot> {
  const now = new Date(); const t = Math.floor(now.getTime() / 1000); const day = 86400;
  const heroes = ['hero.knight.brann', 'cast.witch', 'cast.cleric', 'cast.aeralith', 'cast.black_knight', 'cast.marksman'];
  const rows: RoyaleRow[] = Array.from({ length: 260 }, (_, i) => {
    const first = t - (i * 7919 % 40) * day - (i % 24) * 3600; const done = Math.min(5, 1 + (i * 13 % 6)); const real = done >= 3 && i % 6 !== 0;
    const days = [0, ...(i % 2 ? [1] : []), ...(i % 3 === 0 ? [2, 3] : []), ...(i % 5 === 0 ? [7] : []), ...(i % 11 === 0 ? [30] : []), ...(i % 4 === 0 ? [Math.floor((t - first) / day)] : [])].filter((d) => d * day <= t - first);
    const matches = real ? 1 + (i * 11 % 25) : 0;
    const places = Array.from({ length: 8 }, (_, k) => Math.floor(matches * [3, 4, 5, 5, 4, 3, 2, 1][k]! / 27 + ((i + k) % 3 === 0 ? 1 : 0)));
    const record = { v: 1, ver: i % 4 === 0 ? '0.1.0' : '0.1.1', first, real: real ? first + 600 : 0, days, matches, seconds: matches * (110 + (i % 50)), places,
      onb: Object.fromEntries(['setup', 'tutorial', 'royale', 'name', 'road'].slice(0, done).map((s, k) => [s, [first + k * 120, first + k * 120 + 30 + (i + k * 17) % 90]])),
      heroes: real ? Object.fromEntries(heroes.map((h, k) => [h, Math.max(0, Math.floor(matches * (6 - k) / 15) - (i % 2))])) : {},
      trophies: real ? matches * (8 + (i * 7 % 120)) : 0, notif: i % 9 === 0 ? 1 + (i % 3) : 0 };
    return { createdAt: first, lastLoginAt: first + days.at(-1)! * day, linked: false, summary: summarizeRoyale(record) };
  });
  return { status: 'ok', data: aggregateRoyale(rows, t, { read: 36, failed: 0, pending: 0 }), message: '', checkedAt: now.toISOString() };
}
/** Erdavia Dungeons: registros inventados passados pelo mesmo resumo e agregador da coleta real. */
export function demoDungeons(): Source<DungeonsSnapshot> {
  const now = new Date(); const t = Math.floor(now.getTime() / 1000); const day = 86400;
  const heroes = ['hero.knight', 'hero.mage', 'hero.archer', 'hero.rogue', 'hero.cleric'];
  const dungeons = ['cova', 'ourim', 'junco', 'marcos', 'sorne', 'castelo1', 'castelo2'];
  const rows: DungeonsRow[] = Array.from({ length: 240 }, (_, i) => {
    const first = t - (i * 7919 % 40) * day - (i % 24) * 3600; const done = Math.min(3, 1 + (i * 13 % 4)); const real = done >= 2 && i % 6 !== 0;
    const days = [0, ...(i % 2 ? [1] : []), ...(i % 3 === 0 ? [2, 3] : []), ...(i % 5 === 0 ? [7] : []), ...(i % 11 === 0 ? [30] : []), ...(i % 4 === 0 ? [Math.floor((t - first) / day)] : [])].filter((d) => d * day <= t - first);
    const runs = real ? 1 + (i * 11 % 30) : 0; const won = Math.floor(runs * 0.6); const late = Math.floor(runs * 0.3);
    const record = { v: 1, ver: i % 4 === 0 ? '1.0.1' : '1.0.2', first, real: real ? first + 500 : 0, days, runs, seconds: runs * (240 + (i % 90)),
      outcomes: [won, late, runs - won - late], keyMax: real ? (i * 7 % 18) : 0,
      onb: Object.fromEntries(['setup', 'demo', 'name'].slice(0, done).map((s, k) => [s, [first + k * 200, first + k * 200 + 40 + (i + k * 17) % 160]])),
      dungeons: real ? Object.fromEntries(dungeons.map((d, k) => [d, Math.max(0, Math.floor(runs * (7 - k) / 28) - (i % 2))])) : {},
      heroes: real ? Object.fromEntries(heroes.map((h, k) => [h, Math.max(0, Math.floor(runs * (5 - k) / 15) - (i % 2))])) : {},
      notif: i % 9 === 0 ? 1 + (i % 3) : 0, gifts: i % 13 === 0 ? 3 : 0, review: i % 5 === 0 ? [1, i % 10 === 0 ? 1 : 0] : [0, 0],
      // A 1.0.1 ainda não mandava onde a pessoa para.
      ...(i % 4 === 0 ? {} : { begun: runs + (i % 3), resumed: i % 6 === 1 ? 1 : 0, cuts: [i % 3 === 1 ? 1 : 0, i % 14 === 1 ? 1 : 0],
        stops: real ? { [`${dungeons[i * i % 7]}.${1 + (i % 2)}`]: 1 + (i % 2), ...(i % 3 === 1 ? { 'ourim.2': 1 } : {}) } : {},
        open: i % 7 === 0 ? { dungeon: 'demo', key: 0, map: 1, seconds: 95, falls: 1, where: i % 5 === 0 ? 0 : 1 } : i % 8 === 1 ? { dungeon: 'cova', key: 0, map: 2, seconds: 300, falls: 2, where: 1 } : null }) };
    return { createdAt: first, lastLoginAt: first + days.at(-1)! * day, linked: false, summary: summarizeDungeons(record) };
  });
  return { status: 'ok', data: aggregateDungeons(rows, t, { read: 31, failed: 0, pending: 0 }), message: '', checkedAt: now.toISOString() };
}
