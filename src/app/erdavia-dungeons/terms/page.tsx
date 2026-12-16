import type { Metadata } from 'next';
import { LegalPage } from '@/components/legal/LegalPage';
import { termosErdaviaDungeons } from '@/content/legal';
import { metadadosDaRota } from '@/lib/metadata';

export const metadata: Metadata = metadadosDaRota({
  titulo: termosErdaviaDungeons.metaTitulo,
  descricao: termosErdaviaDungeons.metaDescricao,
  rota: termosErdaviaDungeons.rota,
});

export default function Page() {
  return <LegalPage documento={termosErdaviaDungeons} />;
}
