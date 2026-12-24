// Dati di sola lettura per i widget: GET /functions/v1/widget/<token>
// Il token sta in public.widget_feed; senza un token valido risponde 404.
// Pubblicata il 24/12/2026 con la verifica JWT disattivata: il controllo è sul token.
const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': '*',
}

function reply(status: number, body: unknown) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...CORS, 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  })
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') return new Response(null, { headers: CORS })
  if (req.method !== 'GET') return reply(405, { error: 'method' })
  const token = new URL(req.url).pathname.split('/').pop() ?? ''
  if (!/^[0-9a-f]{64}$/.test(token)) return reply(404, { error: 'not found' })
  const key = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
  const res = await fetch(`${Deno.env.get('SUPABASE_URL')}/rest/v1/rpc/widget_payload`, {
    method: 'POST',
    headers: { apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ p_token: token }),
  })
  if (!res.ok) {
    console.error('widget_payload', res.status, await res.text())
    return reply(502, { error: 'database' })
  }
  const data = await res.json()
  return data ? reply(200, data) : reply(404, { error: 'not found' })
})
