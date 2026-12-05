import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it } from 'vitest';
import { AGUARDANDO, ErdaviaRoyaleAnalytics } from './ErdaviaRoyaleAnalytics';
import { demoRoyale } from '@/lib/analytics/demo';

afterEach(() => { window.history.replaceState(null, '', '/'); });
const checkedAt = new Date().toISOString();
describe('aba do Erdavia Royale', () => {
  it('sem dados mostra "aguardando os primeiros jogadores" no topo e nas abas, com o que falta configurar', () => {
    render(<ErdaviaRoyaleAnalytics data={{ status: 'missing', data: null, message: 'Configure ERDAVIA_ROYALE_UGS_PROJECT_ID.', checkedAt }} />);
    expect(screen.getByRole('region', { name: 'Resumo do que importa' })).toHaveTextContent(AGUARDANDO);
    expect(screen.getAllByRole('tab').map((t) => t.textContent)).toEqual(['Funil', 'Retenção', 'Partidas', 'Heróis e ligas']);
    expect(screen.getByRole('tabpanel')).toHaveTextContent(AGUARDANDO);
    expect(screen.getByRole('tabpanel')).toHaveTextContent('ERDAVIA_ROYALE_UGS_PROJECT_ID');
  });
  it('coleta sem nenhum registro ainda também aguarda', () => {
    const empty = demoRoyale(); empty.data = { ...empty.data!, players: 0 };
    render(<ErdaviaRoyaleAnalytics data={empty} />);
    expect(screen.getByRole('tabpanel')).toHaveTextContent(AGUARDANDO);
  });
  it('com dados: resumo no topo, funil, retenção, partidas, heróis e ligas', async () => {
    render(<ErdaviaRoyaleAnalytics data={demoRoyale()} demo />);
    const resumo = screen.getByRole('region', { name: 'Resumo do que importa' });
    for (const label of ['Instalações · 7 dias', 'Ativos hoje', 'Terminaram o onboarding', 'Voltaram no dia seguinte', 'Voltaram no 7º dia', 'Partidas por jogador']) expect(resumo).toHaveTextContent(label);
    for (const passo of ['Primeira abertura', 'Idade e carregamento', 'Tutorial guiado', 'Primeiro Cerco', 'Nome da conta', 'Trilha de troféus', 'Voltou no 30º dia']) expect(screen.getByRole('tabpanel')).toHaveTextContent(passo);
    await userEvent.click(screen.getByRole('tab', { name: 'Retenção' }));
    for (const t of ['Voltaram no 30º dia', 'Ativos na semana (WAU)', 'Voltaram por notificação', '0.1.1']) expect(screen.getByRole('tabpanel')).toHaveTextContent(t);
    await userEvent.click(screen.getByRole('tab', { name: 'Partidas' }));
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Colocação final');
    expect(screen.getByRole('tabpanel')).toHaveTextContent('8º');
    await userEvent.click(screen.getByRole('tab', { name: 'Heróis e ligas' }));
    for (const t of ['Brann', 'Witch', 'Ferro · 0–299', 'Mestre · 2100+']) expect(screen.getByRole('tabpanel')).toHaveTextContent(t);
  });
});
