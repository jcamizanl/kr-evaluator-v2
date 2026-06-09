import React, { useState } from 'react'

const NIVEL_STYLE = {
  Excelente: { color: '#00d9a6', bg: 'rgba(0,217,166,.12)' },
  Bueno:     { color: '#58a6ff', bg: 'rgba(88,166,255,.12)' },
  Regular:   { color: '#e3b341', bg: 'rgba(227,179,65,.12)' },
  Deficiente:{ color: '#f85149', bg: 'rgba(248,81,73,.12)' },
}

function ScoreBar({ score = 0, nivel }) {
  const c = NIVEL_STYLE[nivel]?.color || '#e3b341'
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
      <div style={{ flex: 1, height: 6, background: 'var(--bg-subtle)', borderRadius: 100, overflow: 'hidden', minWidth: 50 }}>
        <div style={{ height: '100%', width: `${score}%`, background: c, borderRadius: 100 }} />
      </div>
      <span style={{ fontSize: '0.8rem', fontWeight: 700, color: c, minWidth: 24 }}>{score}</span>
    </div>
  )
}

export default function KRTable({ records, onDelete, onExport, onSelect, selectedId }) {
  const [confirm, setConfirm] = useState(null)

  const tryDelete = (id) => {
    if (confirm === id) { onDelete(id); setConfirm(null) }
    else setConfirm(id)
  }

  if (!records.length) return (
    <div style={{
      background: 'var(--bg-card)', border: '1px solid var(--border)',
      borderRadius: 'var(--radius-xl)', padding: '3rem 2rem',
      display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10,
      boxShadow: 'var(--shadow)',
    }}>
      <span style={{ fontSize: 40 }}>◎</span>
      <p style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Sin evaluaciones aún</p>
      <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Evalúa tu primer KR y aparecerá aquí</p>
    </div>
  )

  return (
    <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius-xl)', overflow: 'hidden', boxShadow: 'var(--shadow)' }}>
      {/* Toolbar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '1rem 1.5rem', borderBottom: '1px solid var(--border)' }}>
        <div>
          <span style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--text-primary)' }}>
            Historial
          </span>
          <span style={{ marginLeft: 8, fontSize: '0.75rem', color: 'var(--text-muted)',
            background: 'var(--bg-subtle)', padding: '2px 8px', borderRadius: 100 }}>
            {records.length} {records.length === 1 ? 'evaluación' : 'evaluaciones'}
          </span>
        </div>
        <button onClick={onExport} style={{
          fontFamily: 'inherit', fontSize: '0.8125rem', fontWeight: 600,
          color: 'var(--accent)', background: 'var(--accent-dim)',
          border: '1px solid var(--accent-glow)', borderRadius: 'var(--radius-sm)',
          padding: '0.4rem 0.875rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 5,
        }}>
          ↓ Exportar Excel
        </button>
      </div>

      {/* Table */}
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.8375rem' }}>
          <thead>
            <tr style={{ background: 'var(--bg-subtle)' }}>
              {['Fecha', 'CoE', 'Unidad', 'KR Propuesto', 'Score', 'Nivel', ''].map(h => (
                <th key={h} style={{
                  padding: '0.6rem 1rem', textAlign: 'left', fontSize: '0.72rem',
                  fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em',
                  color: 'var(--text-muted)', borderBottom: '1px solid var(--border)',
                  whiteSpace: 'nowrap',
                }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {records.map(r => {
              const ns = NIVEL_STYLE[r.eval?.nivel] || {}
              const isSelected = r.id === selectedId
              return (
                <tr key={r.id}
                  onClick={() => onSelect(r.id)}
                  style={{
                    borderBottom: '1px solid var(--border-soft)',
                    cursor: 'pointer',
                    background: isSelected ? 'rgba(0,217,166,0.05)' : 'transparent',
                    transition: 'background .15s',
                  }}
                  onMouseEnter={e => { if (!isSelected) e.currentTarget.style.background = 'var(--bg-subtle)' }}
                  onMouseLeave={e => { e.currentTarget.style.background = isSelected ? 'rgba(0,217,166,0.05)' : 'transparent' }}
                >
                  <td style={{ padding: '0.7rem 1rem', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
                    {new Date(r.createdAt).toLocaleDateString('es-PE', { day: '2-digit', month: 'short' })}
                  </td>
                  <td style={{ padding: '0.7rem 1rem', fontWeight: 600, color: 'var(--text-secondary)', whiteSpace: 'nowrap' }}>{r.coe}</td>
                  <td style={{ padding: '0.7rem 1rem', color: 'var(--text-secondary)', whiteSpace: 'nowrap' }}>{r.unidad}</td>
                  <td style={{ padding: '0.7rem 1rem', color: 'var(--text-primary)', maxWidth: 280 }}>
                    <span style={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                      {r.krPropuesto}
                    </span>
                  </td>
                  <td style={{ padding: '0.7rem 1rem', minWidth: 100 }}>
                    <ScoreBar score={r.eval?.score ?? 0} nivel={r.eval?.nivel} />
                  </td>
                  <td style={{ padding: '0.7rem 1rem', whiteSpace: 'nowrap' }}>
                    <span style={{
                      fontSize: '0.72rem', fontWeight: 700,
                      color: ns.color, background: ns.bg,
                      padding: '3px 8px', borderRadius: 100,
                    }}>{r.eval?.nivel ?? '—'}</span>
                  </td>
                  <td style={{ padding: '0.7rem 0.875rem' }} onClick={e => e.stopPropagation()}>
                    <button onClick={() => tryDelete(r.id)} style={{
                      fontFamily: 'inherit', fontSize: '0.75rem', fontWeight: 600,
                      color: confirm === r.id ? 'var(--red)' : 'var(--text-muted)',
                      background: confirm === r.id ? 'var(--red-dim)' : 'transparent',
                      border: confirm === r.id ? '1px solid rgba(248,81,73,.3)' : '1px solid transparent',
                      borderRadius: 'var(--radius-sm)', padding: '3px 7px', cursor: 'pointer',
                      transition: 'all .15s',
                    }}>
                      {confirm === r.id ? '¿Eliminar?' : '✕'}
                    </button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
