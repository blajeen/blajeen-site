import type { Metadata } from 'next';
import { LegalPage } from '@/components/legal/LegalPage';
import { exclusaoMazeTower } from '@/content/legal';
import { metadadosDaRota } from '@/lib/metadata';

export const metadata: Metadata = metadadosDaRota({
  titulo: exclusaoMazeTower.metaTitulo,
  descricao: exclusaoMazeTower.metaDescricao,
  rota: exclusaoMazeTower.rota,
});

export default function Page() {
  return <LegalPage documento={exclusaoMazeTower} />;
}
