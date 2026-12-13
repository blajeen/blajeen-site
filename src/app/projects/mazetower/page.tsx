import type { Metadata } from 'next';
import Link from 'next/link';
import { Section, TituloSecao } from '@/components/layout/Section';
import { linksMazeTower } from '@/content/legal/mazetower';
import { metadadosDaRota } from '@/lib/metadata';
import { ROTAS } from '@/lib/routes';

export const metadata: Metadata = metadadosDaRota({
  titulo: 'MazeTower — Blajeen Labs',
  descricao: 'Privacidade, suporte, termos de uso e solicitações de dados do MazeTower.',
  rota: ROTAS.projetoMazeTower,
});

export default function Page() {
  return (
    <Section rotuladaPor="mazetower-titulo">
      <TituloSecao id="mazetower-titulo" nivel={1}>MazeTower</TituloSecao>
      <p className="medida-texto mt-5 text-lg text-mineral">
        Um jogo da Blajeen Labs.
      </p>
      <nav aria-label="Informações do MazeTower" className="mt-10 max-w-xl border-t border-line">
        <ul>
          {linksMazeTower.map((link) => (
            <li key={link.href} className="border-b border-line">
              <Link
                href={link.href}
                className="alvo-toque flex items-center justify-between gap-4 py-3 text-paper hover:text-signal"
              >
                {link.rotulo}
                <span aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </Section>
  );
}
