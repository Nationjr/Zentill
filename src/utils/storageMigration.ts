/**
 * One-time move of saved data from the old storage names to the Zentill names.
 *
 * Old copies are removed only after the new copy is written and read back,
 * so a failure at any point leaves the original data untouched.
 */

interface Migration {
  from: string
  to: string
  kind: 'records' | 'settings'
}

const MIGRATIONS: Migration[] = [
  { from: 'arcpay_records', to: 'zentill_records', kind: 'records' },
  { from: 'arcpay_settings', to: 'zentill_settings', kind: 'settings' },
]

function parseList(raw: string): { timestamp: number }[] {
  const value: unknown = JSON.parse(raw)
  if (!Array.isArray(value)) throw new Error('not a list')
  return value as { timestamp: number }[]
}

/** Union of two record lists by sale timestamp. The newer copy wins on a clash. */
export function mergeRecordLists(oldRaw: string, newRaw: string): string {
  const byTime = new Map<number, { timestamp: number }>()
  for (const r of parseList(oldRaw)) byTime.set(r.timestamp, r)
  for (const r of parseList(newRaw)) byTime.set(r.timestamp, r)
  return JSON.stringify([...byTime.values()].sort((a, b) => a.timestamp - b.timestamp))
}

export function migrateLegacyStorage(storage: Storage): void {
  for (const m of MIGRATIONS) {
    try {
      const oldRaw = storage.getItem(m.from)
      if (oldRaw === null) continue
      const newRaw = storage.getItem(m.to)

      let next = oldRaw
      if (newRaw !== null) {
        // Both exist: records are merged, settings keep the newer copy
        next = m.kind === 'records' ? mergeRecordLists(oldRaw, newRaw) : newRaw
      } else if (m.kind === 'records') {
        parseList(oldRaw) // refuse to move data that is not a valid list
      }

      storage.setItem(m.to, next)
      if (storage.getItem(m.to) === next) storage.removeItem(m.from)
    } catch {
      // Leave the old data where it is; nothing is lost
    }
  }
}

if (typeof localStorage !== 'undefined') migrateLegacyStorage(localStorage)
