import React, { useState } from 'react'
import ScoreRing from './ScoreRing'
import DimBars from './DimBars'

const ICONS = { fortalezas: '✓', mejoras: '◈', criticos: '✕', sugerencias: '→' }
const COLORS = {
  fortalezas: { accent: '#00d9a6', dim: 'rgba(0,217,166,.1)',  border: 'rgba(0,217,166,.3)' },
  mejoras:    { accent: '#e3b341', dim: 'rgba(227,179,65,.1)', border: 'rgba(227,179,65,.3)' },
  criticos:   { accent: '#f85149', dim: 'rgba(248,81,73,.1)',  border: 'rgba(248,81,73,.3)' },
  sugerencias:{ accent: '#58a6ff', dim: 'rgba(88,166,255,.1)', border: 'rgba(88,166,255,.3)' },
}
const LABELS = { fortalezas: 'Lo que está bien', mejoras: 'Se puede mejorar', criticos: 'Debe corregirse', sugerencias: 'Sugerencias y alternativas' }

function Section({ type, items }) {
  const [open, setOpen] = useState(true)
  if (!items?.length) return null
  const { accent, dim, border } = COLORS[type]

  return (
    <div style={{ borderTop: '1px solid var(--border)' }}>
      <button onClick={() => setOpen(p => !p)} style={{
        width: '100%', display: 'flex', alignItems: 'center', gap: 8,
        padding: '0.75rem 1.5rem', background: 'none', border: 'none',
        cursor: 'pointer', textAlign: 'left', transition: 'background .15s',
      }}>
        <span style={{ color: accent, fontWeight: 700, fontSize: 14 }}>{ICONS[type]}</span>
        <span style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--text-primary)', flex: 1 }}>{LABELS[type]}</span>
        <span style={{ fontSize: '0.72rem', fontWeight: 700, background: 'var(--bg-subtle)',
          color: 'var(--text-secondary)', padding: '2px 8px', borderRadius: 100 }}>{items.length}</span>
        <span style={{ color: 'var(--text-muted)', fontSize: 12 }}>{open ? '▲' : '▼'}</span>
      </button>

      {open && (
        <ul style={{ padding: '0 1.5rem 1rem', display: 'flex', flexDirection: 'column', gap: 8, listStyle: 'none' }}>
          {items.map((item, i) => (
            <li key={i} style={{
              padding: '0.7rem 1rem', background: dim,
              border: `1px solid ${border}`, borderRadius: 'var(--radius)',
              borderLeft: `3px solid ${accent}`, fontSize: '0.875rem',
              lineHeight: 1.55,
            }}>
              {type === 'fortalezas' && (
                <><strong style={{ color: accent }}>{item.aspecto}</strong>
                <span style={{ color: 'var(--text-secondary)' }}> — {item.detalle}</span></>
              )}
              {type === 'mejoras' && (
                <><strong style={{ color: accent }}>{item.aspecto}</strong>
                {item.prioridad === 'alta' && (
                  <span style={{ fontSize: '0.68rem', fontWeight: 700, color: 'var(--red)',
                    background: 'var(--red-dim)', padding: '1px 6px', borderRadius: 4,
                    marginLeft: 6, textTransform: 'uppercase', letterSpacing: '0.04em' }}>Alta</span>
                )}
                <span style={{ color: 'var(--text-secondary)' }}> — {item.detalle}</span></>
              )}
              {type === 'criticos' && (
                <><strong style={{ color: accent }}>{item.aspecto}</strong>
                <span style={{ color: 'var(--text-secondary)' }}> — {item.detalle}</span>
                {item.razon && <p style={{ marginTop: 4, fontSize: '0.8125rem',
                  color: 'var(--red)', fontStyle: 'italic' }}>⚑ {item.razon}</p>}</>
              )}
              {type === 'sugerencias' && (
                <><span style={{ fontSize: '0.7rem', fontWeight: 700, color: accent,
                  background: 'var(--bg-subtle)', padding: '1px 7px', borderRadius: 4,
                  textTransform: 'uppercase', letterSpacing: '0.04em', display: 'inline-block', marginBottom: 5 }}>{item.tipo}</span>
                <p style={{ color: 'var(--text-primary)', fontStyle: 'italic',
                  lineHeight: 1.55, fontFamily: 'Georgia, serif', fontSize: '0.9375rem' }}>"{item.kr}"</p></>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default function EvalPanel({ entry }) {
  if (!entry?.eval) return null
  const { eval: ev, coe, unidad, krPropuesto, iniciativas, createdAt } = entry

  return (
    <div className="fade-up" style={{
      background: 'var(--bg-card)', border: '1px solid var(--border)',
      borderRadius: 'var(--radius-xl)', boxShadow: 'var(--shadow-lg)', overflow: 'hidden',
    }}>
      {/* Header */}
      <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid var(--border)', background: 'var(--bg-subtle)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10, flexWrap: 'wrap' }}>
          <span style={{ fontSize: '0.7rem', fontWeight: 800, color: 'var(--accent)',
            background: 'var(--accent-dim)', padding: '3px 10px', borderRadius: 100,
            letterSpacing: '0.06em', textTransform: 'uppercase', border: '1px solid var(--accent-glow)' }}>{coe}</span>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 500 }}>·</span>
          <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)' }}>{unidad}</span>
          <span style={{ marginLeft: 'auto', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            {new Date(createdAt).toLocaleDateString('es-PE', { day: '2-digit', month: 'short', year: 'numeric' })}
          </span>
        </div>
        <blockquote style={{
          fontFamily: 'Georgia, serif', fontSize: '1rem', fontStyle: 'italic',
          color: 'var(--text-primary)', lineHeight: 1.55, margin: 0,
          borderLeft: '3px solid var(--accent)', paddingLeft: '0.875rem',
        }}>"{krPropuesto}"</blockquote>
      </div>

      {/* Score row */}
      <div style={{ display: 'flex', gap: '1.5rem', padding: '1.5rem', borderBottom: '1px solid var(--border)', alignItems: 'flex-start', flexWrap: 'wrap' }}>
        <ScoreRing score={ev.score} nivel={ev.nivel} />
        <div style={{ flex: 1, minWidth: 220 }}>
          <p style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase',
            letterSpacing: '0.08em', color: 'var(--text-muted)', marginBottom: 6 }}>Resumen ejecutivo</p>
          <p style={{ fontSize: '0.9375rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '1.25rem' }}>{ev.resumen}</p>
          <DimBars dims={ev.dims} />
        </div>
      </div>

      {/* Sections */}
      <Section type="fortalezas"  items={ev.fortalezas} />
      <Section type="mejoras"     items={ev.mejoras} />
      <Section type="criticos"    items={ev.criticos} />
      <Section type="sugerencias" items={ev.sugerencias} />

      {/* Initiatives */}
      {iniciativas?.trim() && (
        <div style={{ padding: '1rem 1.5rem', borderTop: '1px solid var(--border)', background: 'var(--bg-subtle)' }}>
          <p style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase',
            letterSpacing: '0.08em', color: 'var(--text-muted)', marginBottom: 5 }}>Iniciativas registradas</p>
          <pre style={{ fontFamily: 'inherit', fontSize: '0.875rem', color: 'var(--text-secondary)',
            whiteSpace: 'pre-wrap', lineHeight: 1.6 }}>{iniciativas}</pre>
        </div>
      )}
    </div>
  )
}
