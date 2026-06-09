// server.js — Proxy Express para producción
// Necesario para no exponer la API key en el frontend
// Uso: ANTHROPIC_API_KEY=sk-... node server.js

import express from 'express'
import { createServer as createViteServer } from 'vite'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'
import { readFileSync, existsSync } from 'fs'

const __dirname = dirname(fileURLToPath(import.meta.url))
const PORT = process.env.PORT || 3000
const API_KEY = process.env.ANTHROPIC_API_KEY

if (!API_KEY) {
  console.error('\n❌  Falta ANTHROPIC_API_KEY\n   Uso: ANTHROPIC_API_KEY=sk-... node server.js\n')
  process.exit(1)
}

const app = express()
app.use(express.json({ limit: '1mb' }))

// ── Proxy hacia Anthropic ─────────────────────────────────────────────────────
app.post('/api/v1/messages', async (req, res) => {
  try {
    const upstream = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': API_KEY,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify(req.body),
    })

    const data = await upstream.json()
    res.status(upstream.status).json(data)
  } catch (err) {
    console.error('Proxy error:', err)
    res.status(502).json({ error: 'Proxy error', detail: err.message })
  }
})

// ── Servir el build de React ──────────────────────────────────────────────────
const distPath = join(__dirname, 'dist')

if (existsSync(distPath)) {
  // Producción: sirve el build estático
  app.use(express.static(distPath))
  app.get('*', (_req, res) => res.sendFile(join(distPath, 'index.html')))
  app.listen(PORT, () => {
    console.log(`\n✅  KREval corriendo en http://localhost:${PORT}\n`)
  })
} else {
  // Dev fallback: levanta Vite en modo middleware
  const vite = await createViteServer({ server: { middlewareMode: true } })
  app.use(vite.middlewares)
  app.listen(PORT, () => {
    console.log(`\n✅  KREval (dev+proxy) en http://localhost:${PORT}\n`)
  })
}
