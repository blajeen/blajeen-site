import { cronAutorizado } from '@/lib/analytics/cron';
import { syncErdavia } from '@/lib/analytics/erdavia';
import { MissingConfiguration } from '@/lib/analytics/providers';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 300;
/** Lê o registro de telemetria de cada conta do Erdavia Wars (só leitura) e grava o snapshot agregado. Pode ser repetida. */
export async function GET(request: Request) {
  if (!cronAutorizado(request)) return Response.json({ error: 'Não autorizado.' }, { status: 401 });
  try { return Response.json({ status: 'ok', ...(await syncErdavia()) }); }
  catch (error) {
    return Response.json({ error: error instanceof MissingConfiguration ? error.message : 'Coleta do Erdavia não concluída. Confira a service account do projeto do Erdavia e o banco.' }, { status: 503 });
  }
}
