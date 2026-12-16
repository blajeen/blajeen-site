import type { Metadata } from 'next';
import { LegalPage } from '@/components/legal/LegalPage';
import { suporteErdaviaDungeons } from '@/content/legal';
import { metadadosDaRota } from '@/lib/metadata';

export const metadata: Metadata = metadadosDaRota({
  titulo: suporteErdaviaDungeons.metaTitulo,
  descricao: suporteErdaviaDungeons.metaDescricao,
  rota: suporteErdaviaDungeons.rota,
});

export default function Page() {
  return <LegalPage documento={suporteErdaviaDungeons} />;
}
