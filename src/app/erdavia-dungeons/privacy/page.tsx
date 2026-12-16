import type { Metadata } from 'next';
import { LegalPage } from '@/components/legal/LegalPage';
import { privacidadeErdaviaDungeons } from '@/content/legal';
import { metadadosDaRota } from '@/lib/metadata';

export const metadata: Metadata = metadadosDaRota({
  titulo: privacidadeErdaviaDungeons.metaTitulo,
  descricao: privacidadeErdaviaDungeons.metaDescricao,
  rota: privacidadeErdaviaDungeons.rota,
});

export default function Page() {
  return <LegalPage documento={privacidadeErdaviaDungeons} />;
}
