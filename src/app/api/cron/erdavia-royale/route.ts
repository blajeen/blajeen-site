import { cronAutorizado } from '@/lib/analytics/cron';
import { syncRoyale } from '@/lib/analytics/erdavia-royale';
import { MissingConfiguration } from '@/lib/analytics/providers';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 300;
/** Lê o registro de telemetria de cada conta do Erdavia Royale (só leitura) e grava o snapshot agregado. Pode ser repetida. */
export async function GET(request: Request) {
  if (!cronAutorizado(request)) return Response.json({ error: 'Não autorizado.' }, { status: 401 });
  try { return Response.json({ status: 'ok', ...(await syncRoyale()) }); }
  catch (error) {
    return Response.json({ error: error instanceof MissingConfiguration ? error.message : 'Coleta do Erdavia Royale não concluída. Confira a service account do projeto do Royale e o banco.' }, { status: 503 });
  }
}
