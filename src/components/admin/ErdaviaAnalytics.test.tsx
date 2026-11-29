import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it } from 'vitest';
import { AGUARDANDO, ErdaviaAnalytics } from './ErdaviaAnalytics';
import { demoErdavia } from '@/lib/analytics/demo';

afterEach(() => { window.history.replaceState(null, '', '/'); });
const checkedAt = new Date().toISOString();
describe('aba do Erdavia Wars', () => {
  it('sem dados mostra "aguardando os primeiros jogadores" no topo e nas abas, com o que falta configurar', () => {
    render(<ErdaviaAnalytics data={{ status: 'missing', data: null, message: 'Configure ERDAVIA_UGS_PROJECT_ID.', checkedAt }} />);
    expect(screen.getByRole('region', { name: 'Resumo do que importa' })).toHaveTextContent(AGUARDANDO);
    expect(screen.getAllByRole('tab').map((t) => t.textContent)).toEqual(['Funil', 'Retenção', 'Partidas']);
    expect(screen.getByRole('tabpanel')).toHaveTextContent(AGUARDANDO);
    expect(screen.getByRole('tabpanel')).toHaveTextContent('ERDAVIA_UGS_PROJECT_ID');
  });
  it('coleta sem nenhum registro ainda também aguarda', () => {
    const empty = demoErdavia(); empty.data = { ...empty.data!, players: 0 };
    render(<ErdaviaAnalytics data={empty} />);
    expect(screen.getByRole('tabpanel')).toHaveTextContent(AGUARDANDO);
  });
  it('com dados: resumo no topo, funil, retenção e partidas', async () => {
    render(<ErdaviaAnalytics data={demoErdavia()} demo />);
    const resumo = screen.getByRole('region', { name: 'Resumo do que importa' });
    for (const label of ['Jogadores novos · 7 dias', 'Terminaram o onboarding', 'Primeira partida de verdade', 'Voltaram no dia seguinte', 'Voltaram no 7º dia', 'Partidas por dia de jogo']) expect(resumo).toHaveTextContent(label);
    for (const passo of ['Primeira abertura', 'Treino 1', 'Melhoria guiada', 'Nome da conta', 'Treino 3', 'Primeira partida de verdade', 'Chegou ao lugar 2 da Estrada Real', 'Voltou no 7º dia']) expect(screen.getByRole('tabpanel')).toHaveTextContent(passo);
    await userEvent.click(screen.getByRole('tab', { name: 'Retenção' }));
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Voltaram por notificação');
    await userEvent.click(screen.getByRole('tab', { name: 'Partidas' }));
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Vitórias contra o bot por degrau');
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Atirador das ameias');
  });
});
