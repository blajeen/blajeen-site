import type { ReactNode } from 'react';
import { number } from '@/lib/analytics/summary';
import type { Source } from '@/lib/analytics/types';
import { OUTCOMES, type DungeonsSnapshot } from '@/lib/analytics/erdavia-dungeons';
import { Panel, pct, State, Summary, Tiles, Trend, type Headline } from './MorvelioAnalytics';
import { MorvelioTabs, type MorvelioTab } from './MorvelioTabs';
import styles from './MorvelioAnalytics.module.css';

export const AGUARDANDO = 'Aguardando os primeiros jogadores';
const clock = (s: number | null) => (s === null ? '—' : `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}`);
const share = ([part, whole]: [number, number]) => pct(part, whole);
/** Nomes do jogo (EdDungeons.All); masmorra nova fora daqui aparece com o nome tirado do id. */
const DUNGEONS: Record<string, string> = {
  demo: 'Masmorra demonstrativa', ourim: 'Terras de Ourim', cova: 'Galerias da Cova Alva', cova2: 'Coração da Cova Alva', junco: 'Margens do Junco', sorne: 'Sorvedouro do Sorne', marenne: 'Rota de Marenne',
  roda: 'Engrenagens da Grande Roda', roda2: 'Fornalha da Grande Roda', marcos: 'Marcos da Roda', castelo1: 'Pátio de Velidor', velidor: 'Portas de Velidor', castelo2: 'Salões de Velidor', castelo3: 'Trono de Velidor',
};
// shortcut: nome do herói tirado da chave; trocar por catálogo quando o site tiver os nomes do jogo
const label = (key: string) => key.split('.').at(-1)!.replace(/_/g, ' ').replace(/^./, (c) => c.toUpperCase());
const dungeon = (id: string) => DUNGEONS[id] ?? label(id);
/** "ourim.2" → "Terras de Ourim · mapa 2" */
const place = (at: string) => { const dot = at.lastIndexOf('.'); return `${dungeon(at.slice(0, dot))} · mapa ${at.slice(dot + 1)}`; };
function headlines(u: DungeonsSnapshot | null): Headline[] {
  const named = u?.funnel.find((f) => f.id === 'name')?.count ?? 0;
  const items: Array<[string, string, string]> = u ? [
    ['Instalações · 7 dias', number(u.recent, 0), `${number(u.players, 0)} no total · primeira abertura`],
    ['Ativos hoje', number(u.active.dau, 0), `${number(u.active.wau, 0)} na semana · DAU/WAU ${pct(u.active.dau, u.active.wau)}`],
    ['Terminaram o onboarding', pct(named, u.players), `${number(named, 0)} chegaram ao lobby com nome`],
    ['Voltaram no dia seguinte', share(u.retention.d1), `${number(u.retention.d1[1], 0)} contas com 1 dia ou mais`],
    ['Voltaram no 7º dia', share(u.retention.d7), `${number(u.retention.d7[1], 0)} contas com 7 dias ou mais`],
    ['Corridas por jogador', number(u.runs.perPlayerMedian, 0), `Mediana · corrida dura ${clock(u.runs.durationAvg)} em média`],
  ] : ['Instalações · 7 dias', 'Ativos hoje', 'Terminaram o onboarding', 'Voltaram no dia seguinte', 'Voltaram no 7º dia', 'Corridas por jogador'].map((l) => [l, '—', AGUARDANDO]);
  return items.map(([label, value, detail]) => ({ label, value, detail, tone: 'neutral' })); // sem meta aprovada: sem cor de bom/ruim
}
function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return <div className={styles.tableWrap}><table><thead><tr>{head.map((h) => <th key={h}>{h}</th>)}</tr></thead><tbody>{rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>)}</tbody></table></div>;
}
export function ErdaviaDungeonsAnalytics({ data, demo = false }: { data: Source<DungeonsSnapshot>; demo?: boolean }) {
  const u = data.data?.players ? data.data : null;
  const wait = <Panel title={AGUARDANDO} detail="A aba se enche sozinha depois da primeira coleta com contas que já abriram o jogo.">{data.data ? <p className={styles.empty}>Coleta de {new Date(data.data.takenAt).toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' })}: {number(data.data.total, 0)} contas no Unity, nenhuma com registro de telemetria ainda.</p> : <State source={data} />}</Panel>;
  const tab = (render: (u: DungeonsSnapshot) => ReactNode) => (u ? <>{u.pending > 0 && <p className={`${styles.note} ${styles.bad}`}>{number(u.pending, 0)} contas ficaram para a próxima coleta (limite do Unity por execução).</p>}{render(u)}</> : wait);
  const ended = (x: DungeonsSnapshot) => x.outcomes.reduce((a, v) => a + v, 0);
  const keyed = (x: DungeonsSnapshot) => x.keys.reduce((a, k) => a + k.players, 0);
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
        { label: 'Presentes de retorno', value: number(u.gifts.total, 0), detail: `${number(u.gifts.players, 0)} jogadores receberam presentes de 15 ou 30 dias fora` },
        { label: 'Avaliação', value: pct(u.review.yes, u.review.asked), detail: `${number(u.review.yes, 0)} SIM em ${number(u.review.asked, 0)} perguntas a ${number(u.review.players, 0)} jogadores` },
      ]} /></Panel>
      <div className={styles.two}>
        <Panel title="Instalações por dia" detail="Brasília · primeira abertura · últimos 30 dias"><Trend source={{ ...data, data: u.newPerDay }} title="Instalações" unit="" /></Panel>
        <Panel title="Versão do jogo" detail="Versão do último registro de cada conta">
          <Table head={['Versão', 'Jogadores', '% das contas']} rows={u.versions.map((v) => [v.ver, number(v.players, 0), pct(v.players, u.players)])} />
        </Panel>
      </div>
    </>) },
    { id: 'corridas', label: 'Corridas', content: tab((u) => <>
      <Panel title="Corridas de verdade" detail="A masmorra demonstrativa do onboarding não conta"><Tiles items={[
        { label: 'Corridas', value: number(u.runs.total, 0), detail: `${number(u.runs.players, 0)} jogadores fizeram pelo menos uma` },
        { label: 'Por jogador', value: number(u.runs.perPlayerMedian, 0), detail: 'Mediana entre quem fez pelo menos uma' },
        { label: 'Duração média', value: clock(u.runs.durationAvg), detail: 'Minutos:segundos, todas as corridas' },
      ]} /></Panel>
      <div className={styles.two}>
        <Panel title="Como a corrida terminou" detail="Vencida dentro do tempo, fora do tempo ou abandonada">
          <Table head={['Resultado', 'Corridas', '% das corridas']} rows={OUTCOMES.map((o, i) => [o, number(u.outcomes[i]!, 0), pct(u.outcomes[i]!, ended(u))])} />
        </Panel>
        <Panel title="Maior chave vencida" detail="Só conta chave vencida dentro do tempo · entre quem fez pelo menos uma corrida">
          <Table head={['Chave', 'Jogadores', '% dos jogadores']} rows={u.keys.map((k) => [k.band, number(k.players, 0), pct(k.players, keyed(u))])} />
        </Panel>
      </div>
    </>) },
    { id: 'paradas', label: 'Onde param', content: tab(({ stops: s }) => (s?.players ? <>
      <Panel title="Quem fecha o jogo no meio" detail={`${number(s.players, 0)} jogadores na versão 1.0.2 ou mais nova, a primeira que registra isto`}><Tiles items={[
        { label: 'Corridas começadas', value: number(s.begun, 0), detail: 'Sem contar a masmorra demonstrativa' },
        { label: 'Fecharam no meio e reabriram', value: number(s.cuts[0]! + s.cuts[1]!, 0), detail: `${number(s.cuts[1]!, 0)} com o jogo na tela, provável travamento` },
        { label: 'Continuaram de onde pararam', value: pct(s.resumed, s.cuts[0]! + s.cuts[1]!), detail: `${number(s.resumed, 0)} corridas retomadas depois de reabrir o jogo` },
        { label: 'Pararam no meio e não voltaram', value: number(s.gone, 0), detail: `Há mais de um dia sem entrar · ${number(s.goneOnScreen, 0)} com o jogo na tela, possível travamento` },
      ]} /></Panel>
      <Panel title="Mapas onde mais param" detail="15 mapas com mais paradas · soma quem abandonou, quem fechou o jogo no meio e quem não voltou">{s.places.length ? <Table head={['Mapa', 'Paradas', 'Não voltaram', '% das paradas']} rows={s.places.map((p) => [place(p.at), number(p.stops, 0), number(p.gone, 0), pct(p.stops, s.total)])} /> : <p className={styles.empty}>Ninguém parou no meio de uma corrida ainda.</p>}</Panel>
    </> : <Panel title="Aguardando a versão 1.0.2" detail="As versões anteriores do jogo não registram onde a pessoa para."><p className={styles.empty}>A aba se enche na primeira coleta depois que alguém jogar a 1.0.2.</p></Panel>)) },
    { id: 'masmorras', label: 'Masmorras e heróis', content: tab((u) => <div className={styles.two}>
      <Panel title="Masmorras mais jogadas" detail="15 masmorras com mais corridas · % de todas as corridas">{u.dungeons.length ? <Table head={['Masmorra', 'Corridas', '% das corridas']} rows={u.dungeons.map((d) => [dungeon(d.id), number(d.runs, 0), pct(d.runs, u.dungeonRuns)])} /> : <p className={styles.empty}>Nenhuma corrida de verdade ainda.</p>}</Panel>
      <Panel title="Heróis mais jogados" detail="15 heróis mais escolhidos · % de todas as corridas">{u.heroes.length ? <Table head={['Herói', 'Corridas', '% das corridas']} rows={u.heroes.map((h) => [label(h.hero), number(h.picks, 0), pct(h.picks, u.heroPicks)])} /> : <p className={styles.empty}>Nenhuma corrida de verdade ainda.</p>}</Panel>
    </div>) },
  ];
  return <div className={styles.root}>
    {demo && <div className={styles.demo} role="status"><strong>Dados de exemplo</strong><span>Números fictícios para conferir o painel. Este modo não consulta o Unity.</span></div>}
    <Summary items={headlines(u)} />
    <MorvelioTabs tabs={tabs} label="Seções da Analytics do Erdavia Dungeons" />
    <p className={styles.note}>Fonte: registro {'"erdavia_dungeons_telemetria_v1"'} do Cloud Save do projeto do Erdavia Dungeons, separado do Wars, do Royale e do Morvelio{data.data ? ` · coleta de ${new Date(data.data.takenAt).toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' })}` : ''}. Só agregados, sem ids nem nomes de jogadores.</p>
  </div>;
}
