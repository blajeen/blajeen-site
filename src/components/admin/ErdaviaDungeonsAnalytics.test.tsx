import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it } from 'vitest';
import { AGUARDANDO, ErdaviaDungeonsAnalytics } from './ErdaviaDungeonsAnalytics';
import { demoDungeons } from '@/lib/analytics/demo';

afterEach(() => { window.history.replaceState(null, '', '/'); });
const checkedAt = new Date().toISOString();
describe('aba do Erdavia Dungeons', () => {
  it('sem dados mostra "aguardando os primeiros jogadores" no topo e nas abas, com o que falta configurar', () => {
    render(<ErdaviaDungeonsAnalytics data={{ status: 'missing', data: null, message: 'Configure ERDAVIA_DUNGEONS_UGS_PROJECT_ID.', checkedAt }} />);
    expect(screen.getByRole('region', { name: 'Resumo do que importa' })).toHaveTextContent(AGUARDANDO);
    expect(screen.getAllByRole('tab').map((t) => t.textContent)).toEqual(['Funil', 'Retenção', 'Corridas', 'Onde param', 'Masmorras e heróis']);
    expect(screen.getByRole('tabpanel')).toHaveTextContent('ERDAVIA_DUNGEONS_UGS_PROJECT_ID');
  });
  it('coleta sem nenhum registro ainda também aguarda', () => {
    const empty = demoDungeons(); empty.data = { ...empty.data!, players: 0 };
    render(<ErdaviaDungeonsAnalytics data={empty} />);
    expect(screen.getByRole('tabpanel')).toHaveTextContent(AGUARDANDO);
  });
  it('com dados: resumo no topo, funil, retenção, corridas, masmorras e heróis', async () => {
    render(<ErdaviaDungeonsAnalytics data={demoDungeons()} demo />);
    const resumo = screen.getByRole('region', { name: 'Resumo do que importa' });
    for (const label of ['Instalações · 7 dias', 'Ativos hoje', 'Terminaram o onboarding', 'Voltaram no dia seguinte', 'Voltaram no 7º dia', 'Corridas por jogador']) expect(resumo).toHaveTextContent(label);
    for (const passo of ['Primeira abertura', 'Idade e carregamento', 'Masmorra demonstrativa', 'Nome da conta', 'Venceu uma chave +1 ou mais', 'Voltou no 30º dia']) expect(screen.getByRole('tabpanel')).toHaveTextContent(passo);
    await userEvent.click(screen.getByRole('tab', { name: 'Retenção' }));
    for (const t of ['Voltaram por notificação', 'Presentes de retorno', 'Avaliação', '1.0.1']) expect(screen.getByRole('tabpanel')).toHaveTextContent(t);
    await userEvent.click(screen.getByRole('tab', { name: 'Corridas' }));
    for (const t of ['Vencida no tempo', 'Abandonada', '+15 ou mais']) expect(screen.getByRole('tabpanel')).toHaveTextContent(t);
    await userEvent.click(screen.getByRole('tab', { name: 'Onde param' }));
    for (const t of ['Continuaram de onde pararam', 'Terras de Ourim · mapa 2', 'Masmorra demonstrativa · mapa 1']) expect(screen.getByRole('tabpanel')).toHaveTextContent(t);
    await userEvent.click(screen.getByRole('tab', { name: 'Masmorras e heróis' }));
    for (const t of ['Galerias da Cova Alva', 'Knight']) expect(screen.getByRole('tabpanel')).toHaveTextContent(t);
  });
  it('retrato gravado antes destes campos, ou sem ninguém na 1.0.2: a aba avisa em vez de quebrar', async () => {
    const old = demoDungeons(); delete old.data!.stops;
    render(<ErdaviaDungeonsAnalytics data={old} />);
    await userEvent.click(screen.getByRole('tab', { name: 'Onde param' }));
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Aguardando a versão 1.0.2');
  });
});
