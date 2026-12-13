import type { Metadata } from 'next';
import { LegalPage } from '@/components/legal/LegalPage';
import { suporteMazeTower } from '@/content/legal';
import { metadadosDaRota } from '@/lib/metadata';

export const metadata: Metadata = metadadosDaRota({
  titulo: suporteMazeTower.metaTitulo,
  descricao: suporteMazeTower.metaDescricao,
  rota: suporteMazeTower.rota,
});

export default function Page() {
  return <LegalPage documento={suporteMazeTower} />;
}
