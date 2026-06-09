import React from 'react'

const COLOR = { Excelente: '#00d9a6', Bueno: '#58a6ff', Regular: '#e3b341', Deficiente: '#f85149' }
const BG    = { Excelente: 'rgba(0,217,166,.12)', Bueno: 'rgba(88,166,255,.12)', Regular: 'rgba(227,179,65,.12)', Deficiente: 'rgba(248,81,73,.12)' }

export default function ScoreRing({ score = 0, nivel = 'Regular' }) {
  const c = COLOR[nivel] || COLOR.Regular
  const b = BG[nivel] || BG.Regular
  const R = 46, circ = 2 * Math.PI * R
  const dash = circ - (score / 100) * circ

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
      <svg width={120} height={120} viewBox="0 0 110 110">
        <circle cx={55} cy={55} r={R} fill="none" stroke="var(--bg-subtle)" strokeWidth={9} />
        <circle cx={55} cy={55} r={R} fill="none" stroke={c} strokeWidth={9}
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={dash}
          transform="rotate(-90 55 55)"
          style={{ transition: 'stroke-dashoffset 1.1s cubic-bezier(.4,0,.2,1)' }}
        />
        <text x={55} y={50} textAnchor="middle" dominantBaseline="middle"
          fontSize={24} fontWeight={800} fill={c} fontFamily="Inter,sans-serif">
          {score}
        </text>
        <text x={55} y={68} textAnchor="middle" fontSize={10}
          fill="var(--text-muted)" fontFamily="Inter,sans-serif">
          / 100
        </text>
      </svg>
      <span style={{
        padding: '3px 14px', borderRadius: 100, fontSize: '0.8rem', fontWeight: 700,
        background: b, color: c, letterSpacing: '0.03em',
      }}>{nivel}</span>
    </div>
  )
}
