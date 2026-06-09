import React from 'react'

const DIMS = [
  { key: 'redaccion',   label: 'Redacción' },
  { key: 'medibilidad', label: 'Medibilidad' },
  { key: 'temporalidad',label: 'Temporalidad' },
  { key: 'valor',       label: 'Valor negocio' },
  { key: 'alineacion',  label: 'Alineación' },
]

function color(v) {
  if (v >= 75) return '#00d9a6'
  if (v >= 50) return '#58a6ff'
  if (v >= 30) return '#e3b341'
  return '#f85149'
}

export default function DimBars({ dims = {} }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      {DIMS.map(({ key, label }) => {
        const v = dims[key] ?? 0
        const c = color(v)
        return (
          <div key={key} style={{ display: 'grid', gridTemplateColumns: '110px 1fr 32px', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', fontWeight: 500 }}>{label}</span>
            <div style={{ height: 7, background: 'var(--bg-subtle)', borderRadius: 100, overflow: 'hidden' }}>
              <div style={{ height: '100%', width: `${v}%`, background: c, borderRadius: 100,
                animation: 'grow 0.9s cubic-bezier(.4,0,.2,1) both' }} />
            </div>
            <span style={{ fontSize: '0.78rem', fontWeight: 700, color: c, textAlign: 'right' }}>{v}</span>
          </div>
        )
      })}
    </div>
  )
}
