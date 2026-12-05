import type { ReactNode } from 'react';
import { number } from '@/lib/analytics/summary';
import type { Source } from '@/lib/analytics/types';
import type { RoyaleSnapshot } from '@/lib/analytics/erdavia-royale';
import { Panel, pct, State, Summary, Tiles, Trend, type Headline } from './MorvelioAnalytics';
import { MorvelioTabs, type MorvelioTab } from './MorvelioTabs';
import styles from './MorvelioAnalytics.module.css';

export const AGUARDANDO = 'Aguardando os primeiros jogadores';
const clock = (s: number | null) => (s === null ? '—' : `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}`);
const share = ([part, whole]: [number, number]) => pct(part, whole);
const heroName = (key: string) => key.split('.').at(-1)!.replace(/_/g, ' ').replace(/^./, (c) => c.toUpperCase()); // shortcut: nome tirado da chave; trocar por catálogo quando o site tiver os nomes do jogo
function headlines(u: RoyaleSnapshot | null): Headline[] {
  const road = u?.funnel.find((f) => f.id === 'road')?.count ?? 0;
  const items: Array<[string, string, string]> = u ? [
    ['Instalações · 7 dias', number(u.recent, 0), `${number(u.players, 0)} no total · primeira abertura`],
    ['Ativos hoje', number(u.active.dau, 0), `${number(u.active.wau, 0)} na semana · DAU/WAU ${pct(u.active.dau, u.active.wau)}`],
    ['Terminaram o onboarding', pct(road, u.players), `${number(road, 0)} chegaram à trilha de troféus`],
    ['Voltaram no dia seguinte', share(u.retention.d1), `${number(u.retention.d1[1], 0)} contas com 1 dia ou mais`],
    ['Voltaram no 7º dia', share(u.retention.d7), `${number(u.retention.d7[1], 0)} contas com 7 dias ou mais`],
    ['Partidas por jogador', number(u.matches.perPlayerMedian, 0), `Mediana · partida dura ${clock(u.matches.durationAvg)} em média`],
  ] : ['Instalações · 7 dias', 'Ativos hoje', 'Terminaram o onboarding', 'Voltaram no dia seguinte', 'Voltaram no 7º dia', 'Partidas por jogador'].map((l) => [l, '—', AGUARDANDO]);
  return items.map(([label, value, detail]) => ({ label, value, detail, tone: 'neutral' })); // sem meta aprovada: sem cor de bom/ruim
}
function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return <div className={styles.tableWrap}><table><thead><tr>{head.map((h) => <th key={h}>{h}</th>)}</tr></thead><tbody>{rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>)}</tbody></table></div>;
}
export function ErdaviaRoyaleAnalytics({ data, demo = false }: { data: Source<RoyaleSnapshot>; demo?: boolean }) {
  const u = data.data?.players ? data.data : null;
  const wait = <Panel title={AGUARDANDO} detail="A aba se enche sozinha depois da primeira coleta com contas que já abriram o jogo.">{data.data ? <p className={styles.empty}>Coleta de {new Date(data.data.takenAt).toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' })}: {number(data.data.total, 0)} contas no Unity, nenhuma com registro de telemetria ainda.</p> : <State source={data} />}</Panel>;
  const tab = (render: (u: RoyaleSnapshot) => ReactNode) => (u ? <>{u.pending > 0 && <p className={`${styles.note} ${styles.bad}`}>{number(u.pending, 0)} contas ficaram para a próxima coleta (limite do Unity por execução).</p>}{render(u)}</> : wait);
  const placed = (x: RoyaleSnapshot) => x.places.reduce((a, v) => a + v, 0);
  const leagued = (x: RoyaleSnapshot) => x.leagues.reduce((a, l) => a + l.players, 0);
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
      <Panel title="Volta, atividade e notificações" detail="Dia contado a partir da primeira abertura de cada conta, até o 60º"><Tiles items={[
        { label: 'Voltaram no dia seguinte', value: share(u.retention.d1), detail: `${number(u.retention.d1[0], 0)} de ${number(u.retention.d1[1], 0)} contas com 1 dia ou mais` },
        { label: 'Voltaram no 7º dia', value: share(u.retention.d7), detail: `${number(u.retention.d7[0], 0)} de ${number(u.retention.d7[1], 0)} contas com 7 dias ou mais` },
        { label: 'Voltaram no 30º dia', value: share(u.retention.d30), detail: `${number(u.retention.d30[0], 0)} de ${number(u.retention.d30[1], 0)} contas com 30 dias ou mais` },
        { label: 'Ativos hoje (DAU)', value: number(u.active.dau, 0), detail: 'Abriram o jogo no dia atual da conta' },
        { label: 'Ativos na semana (WAU)', value: number(u.active.wau, 0), detail: `Abriram nos últimos 7 dias da conta · DAU/WAU ${pct(u.active.dau, u.active.wau)}` },
        { label: 'Voltaram por notificação', value: pct(u.notif.players, u.notif.returned), detail: `${number(u.notif.players, 0)} dos ${number(u.notif.returned, 0)} jogadores que voltaram abriram o jogo por uma notificação · ${number(u.notif.opens, 0)} aberturas` },
      ]} /></Panel>
      <div className={styles.two}>
        <Panel title="Instalações por dia" detail="Brasília · primeira abertura · últimos 30 dias"><Trend source={{ ...data, data: u.newPerDay }} title="Instalações" unit="" /></Panel>
        <Panel title="Versão do jogo" detail="Versão do último registro de cada conta">
          <Table head={['Versão', 'Jogadores', '% das contas']} rows={u.versions.map((v) => [v.ver, number(v.players, 0), pct(v.players, u.players)])} />
        </Panel>
      </div>
    </>) },
    { id: 'partidas', label: 'Partidas', content: tab((u) => <>
      <Panel title="Partidas de verdade" detail="O tutorial e o primeiro Cerco guiado não contam"><Tiles items={[
        { label: 'Partidas', value: number(u.matches.total, 0), detail: `${number(u.matches.players, 0)} jogadores jogaram pelo menos uma` },
        { label: 'Por jogador', value: number(u.matches.perPlayerMedian, 0), detail: 'Mediana entre quem jogou pelo menos uma' },
        { label: 'Duração média', value: clock(u.matches.durationAvg), detail: 'Minutos:segundos, todas as partidas' },
      ]} /></Panel>
      <Panel title="Colocação final" detail="Em que lugar o jogador terminou, entre 8">
        <Table head={['Lugar', 'Partidas', '% das partidas']} rows={u.places.map((v, i) => [`${i + 1}º`, number(v, 0), pct(v, placed(u))])} />
      </Panel>
    </>) },
    { id: 'herois', label: 'Heróis e ligas', content: tab((u) => <div className={styles.two}>
      <Panel title="Heróis mais jogados" detail="15 heróis mais escolhidos · % de todas as partidas">{u.heroes.length ? <Table head={['Herói', 'Partidas', '% das partidas']} rows={u.heroes.map((h) => [heroName(h.hero), number(h.picks, 0), pct(h.picks, u.heroPicks)])} /> : <p className={styles.empty}>Nenhuma partida de verdade ainda.</p>}</Panel>
      <Panel title="Ligas" detail="Recorde de troféus de quem jogou · 300 troféus por liga, Mestre a partir de 2100">
        <Table head={['Liga', 'Jogadores', '% dos jogadores']} rows={u.leagues.map((l, i) => [`${l.league} · ${i < u.leagues.length - 1 ? `${i * 300}–${i * 300 + 299}` : `${i * 300}+`}`, number(l.players, 0), pct(l.players, leagued(u))])} />
      </Panel>
    </div>) },
  ];
  return <div className={styles.root}>
    {demo && <div className={styles.demo} role="status"><strong>Dados de exemplo</strong><span>Números fictícios para conferir o painel. Este modo não consulta o Unity.</span></div>}
    <Summary items={headlines(u)} />
    <MorvelioTabs tabs={tabs} label="Seções da Analytics do Erdavia Royale" />
    <p className={styles.note}>Fonte: registro {'"erdavia_royale_telemetria_v1"'} do Cloud Save do projeto do Erdavia Royale, separado do Wars e do Morvelio{data.data ? ` · coleta de ${new Date(data.data.takenAt).toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' })}` : ''}. Só agregados, sem ids nem nomes de jogadores.</p>
  </div>;
}
