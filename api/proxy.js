// api/proxy.js — Vercel Serverless Function
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const apiKey = process.env.ANTHROPIC_API_KEY

  // Debug temporal: muestra si la key existe (sin revelarla)
  if (!apiKey) {
    console.error('ENV KEYS disponibles:', Object.keys(process.env).filter(k => !k.startsWith('npm_')))
    return res.status(500).json({
      error: 'ANTHROPIC_API_KEY no configurada en Vercel',
      hint: 'Ve a Vercel → Settings → Environment Variables y haz Redeploy'
    })
  }

  try {
    const upstream = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify(req.body),
    })

    const data = await upstream.json()
    return res.status(upstream.status).json(data)
  } catch (err) {
    console.error('Proxy error:', err)
    return res.status(502).json({ error: 'Proxy error', detail: err.message })
  }
}
