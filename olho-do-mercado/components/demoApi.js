import { scrapeShopeeMock } from '../src/services/demoOffers.js'
import { angles, demoCopies } from '../src/services/demoCopies.js'

const sessionKey = 'olho.mobile.session'
const historyKey = 'olho.mobile.dispatches'
const user = { id: 'demo', email: 'demo@olhodomercado.local', plan: 'essencial' }
const offers = scrapeShopeeMock().map((offer, index) => ({
  ...offer, id: String(index + 1), marketplace: 'Shopee', image_url: offer.image
}))

function reject(status, message) {
  throw Object.assign(new Error(message), { status })
}

function history() {
  try {
    const data = JSON.parse(localStorage.getItem(historyKey) || '[]')
    return Array.isArray(data) ? data : []
  } catch {
    return []
  }
}

function analytics(period) {
  const days = period === '7d' ? 7 : 30
  const cutoff = Date.now() - days * 86_400_000
  const rows = history().filter(row => Date.parse(row.sent_at) >= cutoff)
  const hour = new Intl.DateTimeFormat('pt-BR', {
    hour: '2-digit', hourCycle: 'h23', timeZone: 'America/Sao_Paulo'
  })
  const labels = entries => Array.from(new Set(entries)).map(label => ({ label, value: 0 }))
  return {
    period,
    totals: { dispatches: rows.length, clicks: 0, conversions: 0, commission: 0 },
    charts: {
      byAngle: labels(rows.map(row => row.angle)),
      byHour: labels(rows.map(row => hour.format(new Date(row.sent_at)) + 'h')),
      byMarketplace: rows.length ? [{ label: 'Shopee', value: null }] : []
    },
    history: rows.slice(0, 30)
  }
}

export async function demoApi(path, { body, signal } = {}) {
  signal?.throwIfAborted()
  if (path === '/auth/login') {
    sessionStorage.setItem(sessionKey, 'active')
    return { user }
  }
  if (path === '/auth/logout') {
    sessionStorage.removeItem(sessionKey)
    return null
  }
  if (sessionStorage.getItem(sessionKey) !== 'active') reject(401, 'Entre na demonstração.')
  if (path === '/auth/me') return { user }
  if (path === '/offers') return { offers, demo: true }
  if (path.startsWith('/analytics?')) return analytics(new URLSearchParams(path.split('?')[1]).get('period'))

  const offer = offers.find(offer => offer.id === body?.offer_id)
  if (!offer) reject(404, 'Oferta não encontrada.')
  if (path === '/uses') {
    const texts = demoCopies(offer)
    return {
      offer_title: offer.title, image_url: offer.image, icon: offer.icon,
      tracking_link: offer.destination, demo_link: true,
      copies: angles.map((angle, index) => ({ id: angle, angle, copy_text: texts[index] }))
    }
  }
  if (path === '/dispatch') {
    if (!angles.includes(body.copy_id) || !['telegram', 'whatsapp'].includes(body.channel)) {
      reject(400, 'Escolha uma copy e um canal válido.')
    }
    const entry = {
      id: crypto.randomUUID(), angle: body.copy_id, title: offer.title, marketplace: offer.marketplace,
      channel: body.channel, sent_at: new Date().toISOString(), simulated: true, clicks: 0, conversions: 0, roi: null
    }
    localStorage.setItem(historyKey, JSON.stringify([entry, ...history()].slice(0, 200)))
    return { success: true, simulated: true }
  }
  reject(404, 'Rota não encontrada.')
}
