import type { Metadata } from 'next';
import { LegalPage } from '@/components/legal/LegalPage';
import { termosErdaviaRoyale } from '@/content/legal';
import { metadadosDaRota, OG } from '@/lib/metadata';

export const metadata: Metadata = metadadosDaRota({
  titulo: termosErdaviaRoyale.metaTitulo,
  descricao: termosErdaviaRoyale.metaDescricao,
  rota: termosErdaviaRoyale.rota,
  imagem: OG.erdaviaRoyale,
  imagemAlt: 'Erdavia Royale — Blajeen Labs',
});

export default function Page() {
  return <LegalPage documento={termosErdaviaRoyale} />;
}
