import { useState, useCallback } from 'react'

const SYSTEM = `Eres un experto mundial en metodología OKR con 15+ años diseñando y evaluando Key Results para organizaciones de todas las industrias. Tu criterio es riguroso, práctico y orientado a resultados de negocio reales.

Cuando evalúas un KR analiza estas 5 dimensiones:
1. REDACCIÓN — ¿Empieza con verbo de resultado? ¿Es claro, sin jerga innecesaria?
2. MEDIBILIDAD — ¿Tiene métrica concreta (número, %, ratio, índice)? ¿Se puede rastrear el progreso?
3. TEMPORALIDAD — ¿Tiene fecha o período definido? ¿O queda implícito en el ciclo OKR?
4. VALOR DE NEGOCIO — ¿El resultado esperado tiene impacto claro y relevante para el área?
5. ALINEACIÓN — ¿El KR tiene sentido para el CoE y la unidad que lo propone?

Si hay iniciativas, evalúa también si son coherentes y contribuyen al KR.

RESPONDE SOLO con un JSON válido, sin texto adicional, sin markdown, sin backticks. Usa exactamente esta estructura:
{
  "score": <número 1-100>,
  "nivel": "<Excelente|Bueno|Regular|Deficiente>",
  "resumen": "<2-3 oraciones sobre la calidad general>",
  "fortalezas": [{"aspecto":"<título corto>","detalle":"<explicación concreta>"}],
  "mejoras": [{"aspecto":"<título corto>","detalle":"<qué mejorar y cómo>","prioridad":"<alta|media>"}],
  "criticos": [{"aspecto":"<título corto>","detalle":"<problema grave>","razon":"<por qué es bloqueante>"}],
  "sugerencias": [{"tipo":"<redaccion|metrica|tiempo|alcance>","kr":"<versión alternativa concreta del KR completo>"}],
  "dims": {"redaccion":<0-100>,"medibilidad":<0-100>,"temporalidad":<0-100>,"valor":<0-100>,"alineacion":<0-100>}
}`

// Único endpoint — funciona en Vercel, local con `vercel dev`, y con el server.js de Express
const API_URL = '/api/proxy'

export function useKREvaluator() {
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState(null)

  const evaluate = useCallback(async ({ coe, unidad, kr, krPropuesto, iniciativas }) => {
    setLoading(true)
    setError(null)

    const msg = `Evalúa este Key Result:

CoE: ${coe}
Unidad/Área: ${unidad}
KR actual (referencia): ${kr?.trim() || 'No proporcionado'}
KR propuesto: ${krPropuesto}
${iniciativas?.trim() ? `Iniciativas asociadas:\n${iniciativas}` : 'Iniciativas: No proporcionadas'}`

    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1200,
          system: SYSTEM,
          messages: [{ role: 'user', content: msg }]
        })
      })
      if (!res.ok) {
        const errBody = await res.text().catch(() => '')
        throw new Error(`Error ${res.status}: ${errBody || res.statusText}`)
      }
      const data = await res.json()
      const raw  = data.content.map(b => b.text || '').join('').trim()
        .replace(/^```json\s*/i, '').replace(/^```\s*/i, '').replace(/```\s*$/i, '').trim()
      return JSON.parse(raw)
    } catch (e) {
      setError(e.message || 'No se pudo evaluar el KR. Intenta de nuevo.')
      return null
    } finally {
      setLoading(false)
    }
  }, [])

  return { evaluate, loading, error, clearError: () => setError(null) }
}
