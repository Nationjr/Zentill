import { useEffect, useRef, useState } from 'react'
import { CURRENCIES } from '../utils/currencies'

export type FxRates = Record<string, number>

// Fallback rates used when the live fetch fails or before the first fetch completes.
// Only these few have one. Every other currency is offered only once a live rate has loaded.
const FALLBACK_RATES: FxRates = {
  USD: 1,
  EUR: 0.92,
  NGN: 1650,
  ARS: 980,
  GBP: 0.79,
}

// Currencies the POS can show: taken from the API when it has them, others ignored
const TRACKED = Object.keys(CURRENCIES)

export type RateStatus = 'loading' | 'live' | 'stale' | 'offline'

interface UseFxRatesResult {
  rates: FxRates
  status: RateStatus
  updatedAt: Date | null
  source: RateSource | null
  refresh: () => void
}

const POLL_INTERVAL_MS = 60_000   // look for new rates every 60 seconds
const STALE_AFTER_MS   = 5 * 60_000  // mark stale if the last update is over 5 minutes old

// Main source: Coinbase's public rates feed, quoted per 1 USDC. It needs no key and moves roughly
// every minute. Backup: an open (CC0) daily rates file, tried on two mirrors. It needs no credit line.
const COINBASE_URL = 'https://api.coinbase.com/v2/exchange-rates?currency=USDC'
const BACKUP_URLS = [
  'https://latest.currency-api.pages.dev/v1/currencies/usd.json',
  'https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.json',
]

export type RateSource = 'coinbase' | 'backup'

// A feed that returns far fewer currencies than expected is treated as broken, not used.
const MIN_COVERAGE = Math.ceil(TRACKED.length * 0.8)

function pick(source: Record<string, unknown>): FxRates {
  const out: FxRates = { USD: 1 }
  for (const sym of TRACKED) {
    if (sym === 'USD') continue
    const live = Number(source[sym])
    if (Number.isFinite(live) && live > 0) out[sym] = live
    else if (FALLBACK_RATES[sym] !== undefined) out[sym] = FALLBACK_RATES[sym]   // keep a known fallback
    // a currency with no live rate and no fallback is simply not offered
  }
  return out
}

async function fromCoinbase(): Promise<FxRates> {
  const res = await fetch(COINBASE_URL, { signal: AbortSignal.timeout(8_000), cache: 'no-store' })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  const json = await res.json() as { data?: { currency?: string; rates?: Record<string, unknown> } }
  if (json.data?.currency !== 'USDC' || !json.data.rates) throw new Error('Unexpected response')
  const out = pick(json.data.rates)
  if (Object.keys(out).length < MIN_COVERAGE) throw new Error('Too few currencies')
  return out
}

async function fromBackup(url: string): Promise<FxRates> {
  const res = await fetch(url, { signal: AbortSignal.timeout(8_000) })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  const json = await res.json() as { usd?: Record<string, unknown> }
  if (!json.usd) throw new Error('Unexpected response')
  // this file uses lower-case codes
  const upper: Record<string, unknown> = {}
  for (const [code, value] of Object.entries(json.usd)) upper[code.toUpperCase()] = value
  const out = pick(upper)
  if (Object.keys(out).length < MIN_COVERAGE) throw new Error('Too few currencies')
  return out
}

export async function fetchRates(): Promise<{ rates: FxRates; source: RateSource }> {
  try {
    return { rates: await fromCoinbase(), source: 'coinbase' }
  } catch {
    let lastError: unknown = new Error('No backup source')
    for (const url of BACKUP_URLS) {
      try { return { rates: await fromBackup(url), source: 'backup' } } catch (e) { lastError = e }
    }
    throw lastError
  }
}

export function useFxRates(): UseFxRatesResult {
  const [rates, setRates] = useState<FxRates>(FALLBACK_RATES)
  const [status, setStatus] = useState<RateStatus>('loading')
  const [updatedAt, setUpdatedAt] = useState<Date | null>(null)
  const [source, setSource] = useState<RateSource | null>(null)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const staleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const mountedRef = useRef(true)

  const doFetch = () => {
    fetchRates()
      .then(({ rates: r, source: src }) => {
        if (!mountedRef.current) return
        setRates(r)
        setSource(src)
        setStatus('live')
        const now = new Date()
        setUpdatedAt(now)
        // Schedule stale transition
        if (staleTimerRef.current) clearTimeout(staleTimerRef.current)
        staleTimerRef.current = setTimeout(() => {
          if (mountedRef.current) setStatus('stale')
        }, STALE_AFTER_MS)
      })
      .catch(() => {
        if (!mountedRef.current) return
        // Keep last known rates; mark offline if we have never fetched, else stale
        setStatus(prev => prev === 'loading' ? 'offline' : 'stale')
      })
  }

  useEffect(() => {
    mountedRef.current = true
    doFetch()
    // Only poll while the app is on screen, and catch up straight away when it comes back
    timerRef.current = setInterval(() => { if (document.visibilityState === 'visible') doFetch() }, POLL_INTERVAL_MS)
    const onVisible = () => { if (document.visibilityState === 'visible') doFetch() }
    document.addEventListener('visibilitychange', onVisible)
    return () => {
      document.removeEventListener('visibilitychange', onVisible)
      mountedRef.current = false
      if (timerRef.current) clearInterval(timerRef.current)
      if (staleTimerRef.current) clearTimeout(staleTimerRef.current)
    }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  return { rates, status, updatedAt, source, refresh: doFetch }
}
