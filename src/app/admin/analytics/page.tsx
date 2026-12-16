import Link from 'next/link';
import { AdminShell } from '@/components/admin/AdminShell';
import { painelAdmin, botaoSecundario } from '@/components/admin/estilos';
import { exigirSessaoAdmin } from '@/lib/admin/sessao';
export const dynamic = 'force-dynamic';
export default async function AnalyticsPage() {
  await exigirSessaoAdmin();
  return <AdminShell titulo="Analytics." descricao="Saúde, avaliações e crescimento dos produtos da Blajeen Labs.">
    <section className={`${painelAdmin} max-w-3xl`}>
      <p className="tecnica text-signal">Jogo mobile · Android e iOS</p>
      <h2 className="mt-4 text-3xl">Morvelio</h2>
      <p className="mt-3 mb-6 text-mineral">Acompanhe a estabilidade do Android, o retorno dos jogadores e as instalações. Telemetria do jogo em breve.</p>
      <div className="flex flex-wrap gap-3"><Link href="/admin/analytics/morvelio" className={botaoSecundario}>Abrir Morvelio →</Link><Link href="/admin/analytics/morvelio?exemplo=1" className={botaoSecundario}>Ver dados de exemplo</Link></div>
    </section>
    <section className={`${painelAdmin} max-w-3xl mt-6`}>
      <p className="tecnica text-signal">Jogo mobile · Em desenvolvimento</p>
      <h2 className="mt-4 text-3xl">Erdavia Wars</h2>
      <p className="mt-3 mb-6 text-mineral">Funil do onboarding, retenção e partidas, com fonte própria no Unity, separada do Morvelio.</p>
      <div className="flex flex-wrap gap-3"><Link href="/admin/analytics/erdavia" className={botaoSecundario}>Abrir Erdavia Wars →</Link><Link href="/admin/analytics/erdavia?exemplo=1" className={botaoSecundario}>Ver dados de exemplo</Link></div>
    </section>
    <section className={`${painelAdmin} max-w-3xl mt-6`}>
      <p className="tecnica text-signal">Jogo mobile · Em desenvolvimento</p>
      <h2 className="mt-4 text-3xl">Erdavia Royale</h2>
      <p className="mt-3 mb-6 text-mineral">Instalações, retenção, onboarding, partidas, heróis e ligas, com fonte própria no Unity, separada do Wars e do Morvelio.</p>
      <div className="flex flex-wrap gap-3"><Link href="/admin/analytics/erdavia-royale" className={botaoSecundario}>Abrir Erdavia Royale →</Link><Link href="/admin/analytics/erdavia-royale?exemplo=1" className={botaoSecundario}>Ver dados de exemplo</Link></div>
    </section>
    <section className={`${painelAdmin} max-w-3xl mt-6`}>
      <p className="tecnica text-signal">Jogo mobile · Em desenvolvimento</p>
      <h2 className="mt-4 text-3xl">Erdavia Dungeons</h2>
      <p className="mt-3 mb-6 text-mineral">Instalações, retenção, onboarding, corridas, chaves, masmorras e heróis, com fonte própria no Unity, separada do Wars, do Royale e do Morvelio.</p>
      <div className="flex flex-wrap gap-3"><Link href="/admin/analytics/erdavia-dungeons" className={botaoSecundario}>Abrir Erdavia Dungeons →</Link><Link href="/admin/analytics/erdavia-dungeons?exemplo=1" className={botaoSecundario}>Ver dados de exemplo</Link></div>
    </section>
  </AdminShell>;
}
