import type { Metadata } from 'next';
import { LegalPage } from '@/components/legal/LegalPage';
import { privacidadeErdaviaRoyale } from '@/content/legal';
import { metadadosDaRota, OG } from '@/lib/metadata';

export const metadata: Metadata = metadadosDaRota({
  titulo: privacidadeErdaviaRoyale.metaTitulo,
  descricao: privacidadeErdaviaRoyale.metaDescricao,
  rota: privacidadeErdaviaRoyale.rota,
  imagem: OG.erdaviaRoyale,
  imagemAlt: 'Erdavia Royale — Blajeen Labs',
});

export default function Page() {
  return <LegalPage documento={privacidadeErdaviaRoyale} />;
}
