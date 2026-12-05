import { AdminShell } from '@/components/admin/AdminShell';
import { ErdaviaAnalytics } from '@/components/admin/ErdaviaAnalytics';
import { botaoSecundario } from '@/components/admin/estilos';
import { exigirSessaoAdmin } from '@/lib/admin/sessao';
import { source } from '@/lib/analytics/dashboard';
import { demoErdavia } from '@/lib/analytics/demo';
import { readErdavia } from '@/lib/analytics/erdavia';
import Link from 'next/link';
export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';
export default async function ErdaviaAnalyticsPage({ searchParams }: { searchParams: Promise<{ exemplo?: string }> }) {
  await exigirSessaoAdmin();
  const demo = (await searchParams).exemplo === '1';
  const data = demo ? demoErdavia() : await source(readErdavia);
  return <AdminShell titulo="Erdavia Wars." descricao="Analytics / Erdavia Wars · Funil, retenção e partidas. Fonte própria, separada do Morvelio."
    acoes={<><Link href="/admin/analytics/morvelio" className={botaoSecundario}>Morvelio</Link><Link href="/admin/analytics/erdavia-royale" className={botaoSecundario}>Erdavia Royale</Link><Link href={demo ? '/admin/analytics/erdavia' : '/admin/analytics/erdavia?exemplo=1'} className={botaoSecundario}>{demo ? 'Ver dados reais' : 'Ver dados de exemplo'}</Link></>}>
    <ErdaviaAnalytics data={data} demo={demo} />
  </AdminShell>;
}
