import type { Metadata } from 'next';
import { ProjectPage } from '@/components/projects/ProjectPage';
import { erdaviaRoyale } from '@/content/projects';
import { metadadosDaRota, OG } from '@/lib/metadata';
import { ROTAS } from '@/lib/routes';

export const metadata: Metadata = metadadosDaRota({
  titulo: erdaviaRoyale.metaTitulo,
  descricao: erdaviaRoyale.metaDescricao,
  rota: ROTAS.projetoErdaviaRoyale,
  imagem: OG.erdaviaRoyale,
  imagemAlt: erdaviaRoyale.banner.alt,
  ogDescricao: erdaviaRoyale.ogDescricao,
});

export default function Page() {
  return <ProjectPage projeto={erdaviaRoyale} />;
}
