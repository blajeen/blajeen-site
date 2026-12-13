import type { Metadata } from 'next';
import { LegalPage } from '@/components/legal/LegalPage';
import { privacidadeMazeTower } from '@/content/legal';
import { metadadosDaRota } from '@/lib/metadata';

export const metadata: Metadata = metadadosDaRota({
  titulo: privacidadeMazeTower.metaTitulo,
  descricao: privacidadeMazeTower.metaDescricao,
  rota: privacidadeMazeTower.rota,
});

export default function Page() {
  return <LegalPage documento={privacidadeMazeTower} />;
}
