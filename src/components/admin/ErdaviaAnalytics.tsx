import type { ReactNode } from 'react';
import { number } from '@/lib/analytics/summary';
import type { Source } from '@/lib/analytics/types';
import type { ErdSnapshot } from '@/lib/analytics/erdavia';
import { Panel, pct, State, Summary, Tiles, Trend, type Headline } from './MorvelioAnalytics';
import { MorvelioTabs, type MorvelioTab } from './MorvelioTabs';
import styles from './MorvelioAnalytics.module.css';

export const AGUARDANDO = 'Aguardando os primeiros jogadores';
const clock = (s: number | null) => (s === null ? '—' : `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}`);
const share = ([part, whole]: [number, number]) => pct(part, whole);
const cardName = (key: string) => key.replace(/_/g, ' ').replace(/^./, (c) => c.toUpperCase()); // shortcut: nome tirado da chave; trocar por catálogo quando o site tiver os nomes do jogo
function headlines(u: ErdSnapshot | null): Headline[] {
  const step = (id: string) => u?.funnel.find((f) => f.id === id);
  const items: Array<[string, string, string]> = u ? [
    ['Jogadores novos · 7 dias', number(u.recent, 0), `${number(u.players, 0)} no total`],
    ['Terminaram o onboarding', pct(step('chest3')?.count ?? 0, u.players), `${number(step('chest3')?.count ?? 0, 0)} abriram o baú do treino 3`],
    ['Primeira partida de verdade', pct(step('real')?.count ?? 0, u.players), 'Depois dos treinos'],
    ['Voltaram no dia seguinte', share(u.retention.d1), `${number(u.retention.d1[1], 0)} contas com 1 dia ou mais`],
    ['Voltaram no 7º dia', share(u.retention.d7), `${number(u.retention.d7[1], 0)} contas com 7 dias ou mais`],
    ['Partidas por dia de jogo', number(u.matches.perDayMedian, 1), `Mediana por jogador · partida dura ${clock(u.matches.durationAvg)} em média`],
  ] : ['Jogadores novos · 7 dias', 'Terminaram o onboarding', 'Primeira partida de verdade', 'Voltaram no dia seguinte', 'Voltaram no 7º dia', 'Partidas por dia de jogo'].map((l) => [l, '—', AGUARDANDO]);
  return items.map(([label, value, detail]) => ({ label, value, detail, tone: 'neutral' })); // sem meta aprovada: sem cor de bom/ruim
}
function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return <div className={styles.tableWrap}><table><thead><tr>{head.map((h) => <th key={h}>{h}</th>)}</tr></thead><tbody>{rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>)}</tbody></table></div>;
}
export function ErdaviaAnalytics({ data, demo = false }: { data: Source<ErdSnapshot>; demo?: boolean }) {
  const u = data.data?.players ? data.data : null;
  const wait = <Panel title={AGUARDANDO} detail="A aba se enche sozinha depois da primeira coleta com contas que já abriram o jogo.">{data.data ? <p className={styles.empty}>Coleta de {new Date(data.data.takenAt).toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' })}: {number(data.data.total, 0)} contas no Unity, nenhuma com registro de telemetria ainda.</p> : <State source={data} />}</Panel>;
  const tab = (render: (u: ErdSnapshot) => ReactNode) => (u ? <>{u.pending > 0 && <p className={`${styles.note} ${styles.bad}`}>{number(u.pending, 0)} contas ficaram para a próxima coleta (limite do Unity por execução).</p>}{render(u)}</> : wait);
  const tabs: MorvelioTab[] = [
    { id: 'funil', label: 'Funil', content: tab((u) => <div className={styles.two}>
      <Panel title="Funil da primeira sessão" detail={`${number(u.players, 0)} jogadores com registro · retenção só entre quem já tem idade para ela`}>
        <Table head={['Passo', 'Jogadores', '% do início']} rows={u.funnel.map((f) => [f.label, number(f.count, 0), pct(f.count, f.base)])} />
      </Panel>
      <Panel title="Tempo de cada passo do onboarding" detail="Mediana entre o início e o fim do passo, entre quem terminou">
        <Table head={['Passo', 'Tempo']} rows={u.onboardingSeconds.map((s) => [s.label, clock(s.median)])} />
      </Panel>
    </div>) },
    { id: 'retencao', label: 'Retenção', content: tab((u) => <>
      <Panel title="Volta e notificações" detail="Dia contado no fuso do aparelho, a partir da primeira abertura"><Tiles items={[
        { label: 'Voltaram no dia seguinte', value: share(u.retention.d1), detail: `${number(u.retention.d1[0], 0)} de ${number(u.retention.d1[1], 0)} contas com 1 dia ou mais` },
        { label: 'Voltaram no 7º dia', value: share(u.retention.d7), detail: `${number(u.retention.d7[0], 0)} de ${number(u.retention.d7[1], 0)} contas com 7 dias ou mais` },
        { label: 'Voltaram por notificação', value: pct(u.notif.players, u.notif.returned), detail: `${number(u.notif.players, 0)} dos ${number(u.notif.returned, 0)} jogadores que voltaram abriram o jogo por uma notificação` },
        { label: 'Aberturas por notificação', value: number(u.notif.opens, 0), detail: 'Soma de todas as contas' },
      ]} /></Panel>
      <Panel title="Jogadores novos por dia" detail="Brasília · primeira abertura · últimos 30 dias"><Trend source={{ ...data, data: u.newPerDay }} title="Jogadores novos" unit="" /></Panel>
    </>) },
    { id: 'partidas', label: 'Partidas', content: tab((u) => <>
      <Panel title="Partidas de verdade" detail="Treinos do onboarding não contam"><Tiles items={[
        { label: 'Partidas', value: number(u.matches.total, 0), detail: `${number(u.matches.players, 0)} jogadores jogaram pelo menos uma` },
        { label: 'Por dia de jogo', value: number(u.matches.perDayMedian, 1), detail: 'Mediana por jogador: partidas ÷ dias em que abriu o jogo' },
        { label: 'Duração média', value: clock(u.matches.durationAvg), detail: 'Minutos:segundos, todas as partidas' },
        { label: 'Cartas jogadas', value: number(u.cardPlays, 0), detail: 'Soma de todas as partidas de verdade' },
      ]} /></Panel>
      <div className={styles.two}>
        <Panel title="Vitórias contra o bot por degrau" detail="Calibragem do bot (ErdRoad.BotTier)">{u.bot.length ? <Table head={['Degrau', 'Partidas', 'Vitórias do jogador']} rows={u.bot.map((b) => [`Degrau ${b.tier}`, number(b.played, 0), `${pct(b.won, b.played)} · ${number(b.won, 0)}`])} /> : <p className={styles.empty}>Nenhuma partida contra o bot ainda.</p>}</Panel>
        <Panel title="Cartas mais usadas" detail="10 cartas mais jogadas · % de todas as cartas jogadas">{u.cards.length ? <Table head={['Carta', 'Jogadas', '% das jogadas']} rows={u.cards.map((c) => [cardName(c.card), number(c.plays, 0), pct(c.plays, u.cardPlays)])} /> : <p className={styles.empty}>Nenhuma carta jogada em partida de verdade ainda.</p>}</Panel>
      </div>
    </>) },
  ];
  return <div className={styles.root}>
    {demo && <div className={styles.demo} role="status"><strong>Dados de exemplo</strong><span>Números fictícios para conferir o painel. Este modo não consulta o Unity.</span></div>}
    <Summary items={headlines(u)} />
    <MorvelioTabs tabs={tabs} label="Seções da Analytics do Erdavia Wars" />
    <p className={styles.note}>Fonte: registro {'"erdavia_telemetria_v1"'} do Cloud Save do projeto do Erdavia Wars, separado do Morvelio{data.data ? ` · coleta de ${new Date(data.data.takenAt).toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' })}` : ''}. Só agregados, sem ids nem nomes de jogadores.</p>
  </div>;
}
