import { render, screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import WarsPage from '@/app/projects/erdavia-wars/page';
import RoyalePage from '@/app/projects/erdavia-royale/page';

vi.mock('@/components/motion/Reveal', () => ({
  Reveal: ({ children }: { children: React.ReactNode }) => children,
}));

describe('páginas públicas de Erdavia', () => {
  it.each([
    ['Erdavia Wars', WarsPage, 'https://apps.apple.com/br/app/erdavia-wars/id6840126782', 'https://play.google.com/store/apps/details?id=br.com.erdaviawars'],
    ['Erdavia Royale', RoyalePage, 'https://apps.apple.com/br/app/erdavia-royale/id6842131711', 'https://play.google.com/store/apps/details?id=br.com.erdaviaroyale'],
  ] as const)('mostra o download de %s nas duas lojas', (nome, Page, ios, android) => {
    render(<Page />);
    const hero = screen.getByRole('region', { name: nome });
    expect(within(hero).getByText('DISPONÍVEL')).toBeInTheDocument();
    expect(within(hero).getByRole('link', { name: /^Baixe na\s*App Store$/ })).toHaveAttribute('href', ios);
    expect(within(hero).getByRole('link', { name: /^Baixe na\s*Google Play$/ })).toHaveAttribute('href', android);
    expect(screen.queryByText(/ainda não existe build público/i)).not.toBeInTheDocument();
    expect(screen.getByText(/a disponibilidade pode variar conforme o país e o dispositivo/i)).toBeInTheDocument();
  });
});
