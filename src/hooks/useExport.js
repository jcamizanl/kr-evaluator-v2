import { useCallback } from 'react'

export function useExport() {
  const exportToExcel = useCallback(async (records) => {
    if (!records.length) return
    const XLSX = await import('xlsx')

    const wb = XLSX.utils.book_new()

    // ── Sheet 1: Resumen ──────────────────────────────────────────────────────
    const summary = records.map((r, i) => ({
      'N°':             i + 1,
      'Fecha':          new Date(r.createdAt).toLocaleDateString('es-PE'),
      'CoE':            r.coe,
      'Unidad':         r.unidad,
      'KR Propuesto':   r.krPropuesto,
      'Score':          r.eval?.score ?? '',
      'Nivel':          r.eval?.nivel ?? '',
      'Redacción':      r.eval?.dims?.redaccion ?? '',
      'Medibilidad':    r.eval?.dims?.medibilidad ?? '',
      'Temporalidad':   r.eval?.dims?.temporalidad ?? '',
      'Valor Negocio':  r.eval?.dims?.valor ?? '',
      'Alineación':     r.eval?.dims?.alineacion ?? '',
      'Resumen':        r.eval?.resumen ?? '',
    }))
    const ws1 = XLSX.utils.json_to_sheet(summary)
    ws1['!cols'] = [4,12,22,22,55,8,12,12,13,14,14,13,60].map(w => ({ wch: w }))
    XLSX.utils.book_append_sheet(wb, ws1, 'Resumen')

    // ── Sheet 2: Fortalezas ───────────────────────────────────────────────────
    const fortalezas = records.flatMap((r, i) =>
      (r.eval?.fortalezas || []).map(f => ({
        'N°': i + 1, 'CoE': r.coe, 'Unidad': r.unidad,
        'KR Propuesto': r.krPropuesto,
        'Aspecto': f.aspecto, 'Detalle': f.detalle
      }))
    )
    if (fortalezas.length) {
      const ws2 = XLSX.utils.json_to_sheet(fortalezas)
      ws2['!cols'] = [4,22,22,50,20,60].map(w => ({ wch: w }))
      XLSX.utils.book_append_sheet(wb, ws2, 'Fortalezas')
    }

    // ── Sheet 3: Mejoras ──────────────────────────────────────────────────────
    const mejoras = records.flatMap((r, i) =>
      (r.eval?.mejoras || []).map(m => ({
        'N°': i + 1, 'CoE': r.coe, 'Unidad': r.unidad,
        'KR Propuesto': r.krPropuesto,
        'Aspecto': m.aspecto, 'Prioridad': m.prioridad, 'Detalle': m.detalle
      }))
    )
    if (mejoras.length) {
      const ws3 = XLSX.utils.json_to_sheet(mejoras)
      ws3['!cols'] = [4,22,22,50,20,10,60].map(w => ({ wch: w }))
      XLSX.utils.book_append_sheet(wb, ws3, 'Mejoras')
    }

    // ── Sheet 4: Críticos ─────────────────────────────────────────────────────
    const criticos = records.flatMap((r, i) =>
      (r.eval?.criticos || []).map(c => ({
        'N°': i + 1, 'CoE': r.coe, 'Unidad': r.unidad,
        'KR Propuesto': r.krPropuesto,
        'Aspecto': c.aspecto, 'Detalle': c.detalle, 'Razón': c.razon
      }))
    )
    if (criticos.length) {
      const ws4 = XLSX.utils.json_to_sheet(criticos)
      ws4['!cols'] = [4,22,22,50,20,60,50].map(w => ({ wch: w }))
      XLSX.utils.book_append_sheet(wb, ws4, 'Críticos')
    }

    // ── Sheet 5: Sugerencias ──────────────────────────────────────────────────
    const sugerencias = records.flatMap((r, i) =>
      (r.eval?.sugerencias || []).map(s => ({
        'N°': i + 1, 'CoE': r.coe, 'Unidad': r.unidad,
        'KR Original': r.krPropuesto,
        'Tipo': s.tipo, 'KR Sugerido': s.kr
      }))
    )
    if (sugerencias.length) {
      const ws5 = XLSX.utils.json_to_sheet(sugerencias)
      ws5['!cols'] = [4,22,22,50,14,65].map(w => ({ wch: w }))
      XLSX.utils.book_append_sheet(wb, ws5, 'Sugerencias')
    }

    const date = new Date().toISOString().slice(0, 10)
    XLSX.writeFile(wb, `KR_Evaluaciones_${date}.xlsx`)
  }, [])

  return { exportToExcel }
}
