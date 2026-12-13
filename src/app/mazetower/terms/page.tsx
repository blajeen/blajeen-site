import type { Metadata } from 'next';
import { LegalPage } from '@/components/legal/LegalPage';
import { termosMazeTower } from '@/content/legal';
import { metadadosDaRota } from '@/lib/metadata';

export const metadata: Metadata = metadadosDaRota({
  titulo: termosMazeTower.metaTitulo,
  descricao: termosMazeTower.metaDescricao,
  rota: termosMazeTower.rota,
});

export default function Page() {
  return <LegalPage documento={termosMazeTower} />;
}
