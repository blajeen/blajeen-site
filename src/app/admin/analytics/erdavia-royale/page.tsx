import { AdminShell } from '@/components/admin/AdminShell';
import { ErdaviaRoyaleAnalytics } from '@/components/admin/ErdaviaRoyaleAnalytics';
import { botaoSecundario } from '@/components/admin/estilos';
import { exigirSessaoAdmin } from '@/lib/admin/sessao';
import { source } from '@/lib/analytics/dashboard';
import { demoRoyale } from '@/lib/analytics/demo';
import { readRoyale } from '@/lib/analytics/erdavia-royale';
import Link from 'next/link';
export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';
export default async function ErdaviaRoyaleAnalyticsPage({ searchParams }: { searchParams: Promise<{ exemplo?: string }> }) {
  await exigirSessaoAdmin();
  const demo = (await searchParams).exemplo === '1';
  const data = demo ? demoRoyale() : await source(readRoyale);
  return <AdminShell titulo="Erdavia Royale." descricao="Analytics / Erdavia Royale · Instalações, retenção, partidas, heróis e ligas. Fonte própria, separada do Wars e do Morvelio."
    acoes={<><Link href="/admin/analytics/morvelio" className={botaoSecundario}>Morvelio</Link><Link href="/admin/analytics/erdavia" className={botaoSecundario}>Erdavia Wars</Link><Link href={demo ? '/admin/analytics/erdavia-royale' : '/admin/analytics/erdavia-royale?exemplo=1'} className={botaoSecundario}>{demo ? 'Ver dados reais' : 'Ver dados de exemplo'}</Link></>}>
    <ErdaviaRoyaleAnalytics data={data} demo={demo} />
  </AdminShell>;
}
