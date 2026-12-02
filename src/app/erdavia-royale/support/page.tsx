import type { Metadata } from 'next';
import { LegalPage } from '@/components/legal/LegalPage';
import { suporteErdaviaRoyale } from '@/content/legal';
import { metadadosDaRota, OG } from '@/lib/metadata';

export const metadata: Metadata = metadadosDaRota({
  titulo: suporteErdaviaRoyale.metaTitulo,
  descricao: suporteErdaviaRoyale.metaDescricao,
  rota: suporteErdaviaRoyale.rota,
  imagem: OG.erdaviaRoyale,
  imagemAlt: 'Erdavia Royale — Blajeen Labs',
});

export default function Page() {
  return <LegalPage documento={suporteErdaviaRoyale} />;
}
