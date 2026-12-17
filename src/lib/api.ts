// Dirección de otra pantalla de Aptus: en onslate, https://<nombre>.onslate.com/ (igual que siempre); con
// VITE_PANTALLAS_BASE (p. ej. https://aptuslegal.app/aptus) apunta a <base>/<nombre>/, que sí se puede incrustar en Books y Creator.
const pantalla = (nombre: string) => {
  const base = ((import.meta.env ? import.meta.env.VITE_PANTALLAS_BASE as string | undefined : '') || '').replace(/\/+$/, '')
  return base ? `${base}/${nombre}/` : `https://${nombre}.onslate.com/`
}
// Función del proyecto Consolidado (OverviewForAptusFinancials): aptus_overview_services.
// Desarrollo usa el proxy de Vite (mismo origen); VITE_API_BASE_URL la reemplaza si se define.
const FALLBACK_API = 'https://overviewforaptusfinancials-730085095.development.catalystserverless.com/server/aptus_overview_services'
export const API_BASE = import.meta.env.DEV
  ? '/api'
  : (import.meta.env.VITE_API_BASE_URL || FALLBACK_API).replace(/\/$/, '')

// A dónde regresa "Cancelar" si no llega ?origin= (calendario consolidado).
export const CALENDAR_URL = import.meta.env.VITE_CALENDAR_URL || pantalla('universal-aptus-calendar')

// Lista de Prebills con la vista "Generar Prebills" abierta (?generar=1).
export const PREBILLS_URL = import.meta.env.VITE_PREBILLS_URL || pantalla('universal-aptus-prebills')
export function generarUrl(org: string) {
  const u = new URL(PREBILLS_URL)
  u.searchParams.set('organization_id', org); u.searchParams.set('generar', '1'); u.searchParams.set('origin', window.location.href)
  return u.toString()
}
