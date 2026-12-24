// Dati e azioni dei widget: /functions/v1/widget/<token>
// GET: i dati (vale il token di lettura e quello di scrittura).
// POST { action, id?, done? }: timer e cose da fare, solo con il token di scrittura.
// I token stanno in public.widget_feed; senza un token valido risponde 404.
// Pubblicata con la verifica JWT disattivata: il controllo è sul token.
const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': '*',
}
const ACTIONS = ['start', 'pause', 'resume', 'stop', 'task']
const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i

function reply(status: number, body: unknown) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...CORS, 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  })
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') return new Response(null, { headers: CORS })
  if (req.method !== 'GET' && req.method !== 'POST') return reply(405, { error: 'method' })
  const token = new URL(req.url).pathname.split('/').pop() ?? ''
  if (!/^[0-9a-f]{64}$/.test(token)) return reply(404, { error: 'not found' })

  let rpc = 'widget_payload'
  const args: Record<string, unknown> = { p_token: token }
  if (req.method === 'POST') {
    const body = await req.json().catch(() => null)
    if (!ACTIONS.includes(body?.action)) return reply(400, { error: 'action' })
    if (body.id != null && !UUID.test(body.id)) return reply(400, { error: 'id' })
    rpc = 'widget_action'
    args.p_action = body.action
    args.p_id = body.id ?? null
    args.p_done = typeof body.done === 'boolean' ? body.done : null
  }

  const key = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
  const res = await fetch(`${Deno.env.get('SUPABASE_URL')}/rest/v1/rpc/${rpc}`, {
    method: 'POST',
    headers: { apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(args),
  })
  if (!res.ok) {
    console.error(rpc, res.status, await res.text())
    return reply(502, { error: 'database' })
  }
  const data = await res.json()
  return data ? reply(200, data) : reply(404, { error: 'not found' })
})
