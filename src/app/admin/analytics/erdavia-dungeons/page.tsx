import { AdminShell } from '@/components/admin/AdminShell';
import { ErdaviaDungeonsAnalytics } from '@/components/admin/ErdaviaDungeonsAnalytics';
import { botaoSecundario } from '@/components/admin/estilos';
import { exigirSessaoAdmin } from '@/lib/admin/sessao';
import { source } from '@/lib/analytics/dashboard';
import { demoDungeons } from '@/lib/analytics/demo';
import { readDungeons } from '@/lib/analytics/erdavia-dungeons';
import Link from 'next/link';
export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';
export default async function ErdaviaDungeonsAnalyticsPage({ searchParams }: { searchParams: Promise<{ exemplo?: string }> }) {
  await exigirSessaoAdmin();
  const demo = (await searchParams).exemplo === '1';
  const data = demo ? demoDungeons() : await source(readDungeons);
  return <AdminShell titulo="Erdavia Dungeons." descricao="Analytics / Erdavia Dungeons · Instalações, retenção, corridas, chaves, masmorras e heróis. Fonte própria, separada do Wars, do Royale e do Morvelio."
    acoes={<><Link href="/admin/analytics/morvelio" className={botaoSecundario}>Morvelio</Link><Link href="/admin/analytics/erdavia" className={botaoSecundario}>Erdavia Wars</Link><Link href="/admin/analytics/erdavia-royale" className={botaoSecundario}>Erdavia Royale</Link><Link href={demo ? '/admin/analytics/erdavia-dungeons' : '/admin/analytics/erdavia-dungeons?exemplo=1'} className={botaoSecundario}>{demo ? 'Ver dados reais' : 'Ver dados de exemplo'}</Link></>}>
    <ErdaviaDungeonsAnalytics data={data} demo={demo} />
  </AdminShell>;
}
