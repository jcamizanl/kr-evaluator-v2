import React, { useState } from 'react'

const EMPTY = { coe: '', unidad: '', kr: '', krPropuesto: '', iniciativas: '' }

export default function KRForm({ onSubmit, loading, error }) {
  const [form, setForm]           = useState(EMPTY)
  const [touched, setTouched]     = useState({})
  const [showInit, setShowInit]   = useState(false)

  const req = ['coe', 'unidad', 'krPropuesto']
  const bad = f => touched[f] && !form[f].trim()

  const set = f => e => setForm(p => ({ ...p, [f]: e.target.value }))
  const blur = f => () => setTouched(p => ({ ...p, [f]: true }))

  const submit = e => {
    e.preventDefault()
    setTouched(Object.fromEntries(req.map(f => [f, true])))
    if (req.some(f => !form[f].trim())) return
    onSubmit({ ...form })
  }

  const reset = () => { setForm(EMPTY); setTouched({}); setShowInit(false) }

  return (
    <form onSubmit={submit} noValidate style={s.form}>
      <div style={s.formHead}>
        <h2 style={s.formTitle}>Evaluar Key Result</h2>
        <p style={s.formSub}>Ingresa los datos del KR para recibir un diagnóstico experto</p>
      </div>

      <div style={s.grid2}>
        <Field label="Centro de Excelencia (CoE)" required err={bad('coe')}>
          <input
            style={{ ...s.input, ...(bad('coe') ? s.inputErr : {}) }}
            value={form.coe} onChange={set('coe')} onBlur={blur('coe')}
            placeholder="ej. Tecnología, Operaciones, Marketing…"
          />
        </Field>
        <Field label="Unidad / Área" required err={bad('unidad')}>
          <input
            style={{ ...s.input, ...(bad('unidad') ? s.inputErr : {}) }}
            value={form.unidad} onChange={set('unidad')} onBlur={blur('unidad')}
            placeholder="ej. Growth, Producto, Finanzas…"
          />
        </Field>
      </div>

      <Field label="KR actual" hint="(opcional — si estás reescribiendo uno existente)">
        <textarea
          style={{ ...s.input, ...s.ta, minHeight: 64 }}
          value={form.kr} onChange={set('kr')}
          placeholder="Pega aquí el KR original para comparar con la nueva versión…"
          rows={2}
        />
      </Field>

      <Field label="KR propuesto" required err={bad('krPropuesto')}
             hint={bad('krPropuesto') ? '— requerido' : '— escribe el KR que quieres evaluar'}>
        <textarea
          style={{ ...s.input, ...s.ta, ...(bad('krPropuesto') ? s.inputErr : {}), minHeight: 80 }}
          value={form.krPropuesto} onChange={set('krPropuesto')} onBlur={blur('krPropuesto')}
          placeholder="ej. Incrementar el NPS de 42 a 65 puntos al cierre del Q3 2025…"
          rows={3}
        />
      </Field>

      <button type="button" onClick={() => setShowInit(p => !p)} style={s.toggleBtn}>
        <span style={{ fontSize: 13 }}>{showInit ? '▲' : '▼'}</span>
        {showInit ? 'Ocultar iniciativas' : 'Agregar iniciativas asociadas'} (opcional)
      </button>

      {showInit && (
        <Field label="Iniciativas asociadas" hint="— una por línea" style={{ animation: 'fadeUp .25s ease' }}>
          <textarea
            style={{ ...s.input, ...s.ta, minHeight: 90 }}
            value={form.iniciativas} onChange={set('iniciativas')}
            placeholder={"1. Rediseñar flujo de onboarding\n2. Lanzar encuesta NPS mensual\n3. Crear canal de soporte 24 h"}
            rows={4}
          />
        </Field>
      )}

      {error && (
        <div style={s.errorBanner}>
          <span style={{ fontSize: 15 }}>⚠</span> {error}
        </div>
      )}

      <div style={s.actions}>
        <button type="button" onClick={reset} disabled={loading} style={s.resetBtn}>
          Limpiar
        </button>
        <button type="submit" disabled={loading} style={s.submitBtn}>
          {loading
            ? <><Spinner /> Evaluando…</>
            : <><span style={{ fontSize: 15 }}>✦</span> Evaluar con IA</>}
        </button>
      </div>
    </form>
  )
}

function Field({ label, required, hint, err, children }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
      <label style={s.label}>
        {label}
        {required && <span style={{ color: 'var(--accent)', marginLeft: 3 }}>*</span>}
        {hint && <span style={{ color: err ? 'var(--red)' : 'var(--text-muted)', fontWeight: 400, fontSize: 12, marginLeft: 5 }}>{hint}</span>}
      </label>
      {children}
    </div>
  )
}

function Spinner() {
  return <span style={{
    display: 'inline-block', width: 15, height: 15,
    border: '2px solid rgba(255,255,255,0.25)',
    borderTopColor: '#fff', borderRadius: '50%',
    animation: 'spin 0.65s linear infinite', marginRight: 6
  }} />
}

const s = {
  form: {
    background: 'var(--bg-card)', border: '1px solid var(--border)',
    borderRadius: 'var(--radius-xl)', padding: '2rem',
    display: 'flex', flexDirection: 'column', gap: '1.125rem',
    boxShadow: 'var(--shadow)',
  },
  formHead: { marginBottom: 4 },
  formTitle: { fontSize: '1.2rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: 4 },
  formSub: { fontSize: '0.875rem', color: 'var(--text-secondary)' },
  grid2: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' },
  label: { fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', letterSpacing: '0.04em', textTransform: 'uppercase' },
  input: {
    fontFamily: 'inherit', fontSize: '0.9375rem', color: 'var(--text-primary)',
    background: 'var(--bg-subtle)', border: '1.5px solid var(--border)',
    borderRadius: 'var(--radius)', padding: '0.6rem 0.875rem',
    transition: 'border-color .15s, box-shadow .15s', width: '100%', outline: 'none',
  },
  ta: { resize: 'vertical', lineHeight: 1.55 },
  inputErr: { borderColor: 'var(--red)', boxShadow: '0 0 0 3px var(--red-dim)' },
  toggleBtn: {
    fontFamily: 'inherit', fontSize: '0.875rem', fontWeight: 500,
    color: 'var(--text-secondary)', background: 'transparent',
    border: '1.5px dashed var(--border)', borderRadius: 'var(--radius)',
    padding: '0.45rem 0.875rem', cursor: 'pointer', display: 'flex', alignItems: 'center',
    gap: 6, width: 'fit-content', transition: 'color .15s, border-color .15s',
  },
  errorBanner: {
    display: 'flex', alignItems: 'center', gap: 8,
    padding: '0.75rem 1rem', background: 'var(--red-dim)', color: 'var(--red)',
    borderRadius: 'var(--radius)', fontSize: '0.875rem', fontWeight: 500,
    border: '1px solid rgba(248,81,73,0.25)',
  },
  actions: { display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 4 },
  resetBtn: {
    fontFamily: 'inherit', fontSize: '0.9rem', fontWeight: 500,
    color: 'var(--text-secondary)', background: 'var(--bg-subtle)',
    border: '1px solid var(--border)', borderRadius: 'var(--radius)',
    padding: '0.6rem 1.2rem', cursor: 'pointer',
  },
  submitBtn: {
    fontFamily: 'inherit', fontSize: '0.9375rem', fontWeight: 600,
    color: '#000', background: 'var(--accent)', border: 'none',
    borderRadius: 'var(--radius)', padding: '0.6rem 1.5rem',
    cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6,
    boxShadow: '0 0 20px var(--accent-glow)', transition: 'opacity .15s, transform .1s',
  },
}
