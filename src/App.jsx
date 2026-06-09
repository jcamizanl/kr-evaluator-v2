import React, { useState } from 'react'
import KRForm from './components/KRForm'
import EvalPanel from './components/EvalPanel'
import KRTable from './components/KRTable'
import { useKRStorage } from './hooks/useKRStorage'
import { useKREvaluator } from './hooks/useKREvaluator'
import { useExport } from './hooks/useExport'

const TABS = ['Evaluar', 'Historial']

export default function App() {
  const { records, add, remove } = useKRStorage()
  const { evaluate, loading, error, clearError } = useKREvaluator()
  const { exportToExcel } = useExport()

  const [tab, setTab]             = useState(0)
  const [latest, setLatest]       = useState(null)
  const [selectedId, setSelectedId] = useState(null)

  const handleSubmit = async (form) => {
    clearError()
    const result = await evaluate(form)
    if (!result) return
    const entry = {
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      ...form,
      eval: result,
    }
    add(entry)
    setLatest(entry)
    setSelectedId(entry.id)
  }

  const handleSelect = (id) => {
    const found = records.find(r => r.id === id)
    setLatest(found || null)
    setSelectedId(id)
    setTab(0)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const selectedEntry = latest?.id === selectedId ? latest : records.find(r => r.id === selectedId)

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Top nav */}
      <header style={{
        borderBottom: '1px solid var(--border)',
        background: 'rgba(13,17,23,0.9)',
        backdropFilter: 'blur(12px)',
        position: 'sticky', top: 0, zIndex: 100,
      }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 1.5rem',
          display: 'flex', alignItems: 'center', gap: '1.5rem', height: 60 }}>
          {/* Logo */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{
              width: 30, height: 30, borderRadius: 8,
              background: 'var(--accent)', display: 'flex', alignItems: 'center',
              justifyContent: 'center', fontSize: 14, fontWeight: 800, color: '#000',
              flexShrink: 0,
            }}>K</span>
            <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '1.05rem',
              color: 'var(--text-primary)', letterSpacing: '-0.02em' }}>
              KR<span style={{ color: 'var(--accent)' }}>Eval</span>
            </span>
          </div>

          {/* Tabs */}
          <nav style={{ display: 'flex', gap: 2, marginLeft: 16 }}>
            {TABS.map((t, i) => (
              <button key={t} onClick={() => setTab(i)} style={{
                fontFamily: 'inherit', fontSize: '0.875rem', fontWeight: 600,
                color: tab === i ? 'var(--accent)' : 'var(--text-secondary)',
                background: tab === i ? 'var(--accent-dim)' : 'transparent',
                border: 'none', borderRadius: 'var(--radius-sm)',
                padding: '0.35rem 0.875rem', cursor: 'pointer',
                transition: 'color .15s, background .15s',
                display: 'flex', alignItems: 'center', gap: 5,
              }}>
                {t}
                {i === 1 && records.length > 0 && (
                  <span style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--text-muted)',
                    background: 'var(--bg-subtle)', padding: '1px 6px', borderRadius: 100 }}>
                    {records.length}
                  </span>
                )}
              </button>
            ))}
          </nav>

          <div style={{ marginLeft: 'auto', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            OKR Quality Analyzer
          </div>
        </div>
      </header>

      {/* Main */}
      <main style={{ flex: 1, maxWidth: 1100, margin: '0 auto', padding: '2rem 1.5rem', width: '100%' }}>

        {tab === 0 && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', alignItems: 'start' }}>
            <div>
              <KRForm onSubmit={handleSubmit} loading={loading} error={error} />

              {loading && (
                <div style={{
                  marginTop: '1.25rem', padding: '1.25rem',
                  background: 'var(--bg-card)', border: '1px solid var(--border)',
                  borderRadius: 'var(--radius-lg)', display: 'flex', alignItems: 'center', gap: 12,
                }}>
                  <span style={{ width: 18, height: 18, border: '2px solid var(--accent-dim)',
                    borderTopColor: 'var(--accent)', borderRadius: '50%',
                    display: 'inline-block', animation: 'spin 0.7s linear infinite', flexShrink: 0 }} />
                  <div>
                    <p style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                      Analizando tu KR…
                    </p>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: 2 }}>
                      Evaluando redacción, medibilidad, temporalidad y alineación
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div>
              {!selectedEntry && !loading && (
                <div style={{
                  background: 'var(--bg-card)', border: '1.5px dashed var(--border)',
                  borderRadius: 'var(--radius-xl)', padding: '3.5rem 2rem',
                  display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12,
                  textAlign: 'center',
                }}>
                  <div style={{ fontSize: 42, opacity: 0.3 }}>◎</div>
                  <p style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
                    La evaluación aparecerá aquí
                  </p>
                  <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', maxWidth: 260 }}>
                    Completa el formulario y haz clic en "Evaluar con IA"
                  </p>
                </div>
              )}
              {selectedEntry && <EvalPanel entry={selectedEntry} />}
            </div>
          </div>
        )}

        {tab === 1 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <KRTable
              records={records}
              onDelete={remove}
              onExport={() => exportToExcel(records)}
              onSelect={handleSelect}
              selectedId={selectedId}
            />
          </div>
        )}
      </main>

      <footer style={{ borderTop: '1px solid var(--border)', padding: '1rem 1.5rem',
        textAlign: 'center', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
        KREval — OKR Quality Analyzer · Datos guardados localmente en tu navegador
      </footer>
    </div>
  )
}
