import type { Metadata } from 'next';
import { LegalPage } from '@/components/legal/LegalPage';
import { exclusaoErdaviaRoyale } from '@/content/legal';
import { metadadosDaRota, OG } from '@/lib/metadata';

export const metadata: Metadata = metadadosDaRota({
  titulo: exclusaoErdaviaRoyale.metaTitulo,
  descricao: exclusaoErdaviaRoyale.metaDescricao,
  rota: exclusaoErdaviaRoyale.rota,
  imagem: OG.erdaviaRoyale,
  imagemAlt: 'Erdavia Royale — Blajeen Labs',
});

export default function Page() {
  return <LegalPage documento={exclusaoErdaviaRoyale} />;
}
