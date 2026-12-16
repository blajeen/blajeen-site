import type { Metadata } from 'next';
import { LegalPage } from '@/components/legal/LegalPage';
import { exclusaoErdaviaDungeons } from '@/content/legal';
import { metadadosDaRota } from '@/lib/metadata';

export const metadata: Metadata = metadadosDaRota({
  titulo: exclusaoErdaviaDungeons.metaTitulo,
  descricao: exclusaoErdaviaDungeons.metaDescricao,
  rota: exclusaoErdaviaDungeons.rota,
});

export default function Page() {
  return <LegalPage documento={exclusaoErdaviaDungeons} />;
}
