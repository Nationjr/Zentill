import { useEffect, useRef } from 'react'
import type { LucideIcon } from 'lucide-react'
import { animate, motion, useMotionTemplate, useMotionValue, useReducedMotion } from 'framer-motion'

export interface TabItem<T extends string> {
  id: T
  label: string
  icon: LucideIcon
}

interface Props<T extends string> {
  tabs: readonly TabItem<T>[]
  active: T
  onChange: (id: T) => void
}

/**
 * Bottom nav with a gliding pill. The pill is a clip-path window over a highlighted copy of
 * the labels, so its two edges can move on their own clocks: the edge in the direction of
 * travel leaves first and the trailing edge catches up a beat later. Paint only, no layout.
 */
export function TabBar<T extends string>({ tabs, active, onChange }: Props<T>) {
  const n = tabs.length
  const index = Math.max(0, tabs.findIndex(t => t.id === active))
  const reduce = useReducedMotion()
  const left = useMotionValue((index * 100) / n)
  const right = useMotionValue(((n - 1 - index) * 100) / n)
  const prev = useRef(index)
  const clip = useMotionTemplate`inset(0% ${right}% 0% ${left}% round 14px)`

  useEffect(() => {
    const from = prev.current
    prev.current = index
    if (from === index) return
    const goingRight = index > from
    const fast = reduce ? { duration: 0 } : { duration: 0.2, ease: [0.2, 0.9, 0.3, 1] as const }
    const slow = reduce ? { duration: 0 } : { duration: 0.36, delay: 0.05, ease: [0.3, 0.7, 0.2, 1] as const }
    const a = animate(left, (index * 100) / n, goingRight ? slow : fast)
    const b = animate(right, ((n - 1 - index) * 100) / n, goingRight ? fast : slow)
    return () => { a.stop(); b.stop() }
  }, [index, n, left, right, reduce])

  const cols = { gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }
  const labelCls = 'flex min-h-[52px] flex-col items-center justify-center gap-1 text-xs font-medium'

  return (
    <nav
      aria-label="Main"
      className="sticky bottom-0 z-10 px-4 py-2"
      style={{
        background: 'var(--surface-strong)',
        borderTop: '1px solid var(--border)',
        backdropFilter: 'blur(12px)',
        paddingBottom: 'max(0.5rem, env(safe-area-inset-bottom))',
      }}
    >
      <div className="relative mx-auto max-w-md">
        <div role="tablist" className="grid" style={cols}>
          {tabs.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              role="tab"
              aria-selected={active === id}
              onClick={() => onChange(id)}
              className={labelCls}
              style={{ color: 'var(--muted)' }}
            >
              <Icon size={20} />
              {label}
            </button>
          ))}
        </div>
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{ clipPath: clip, background: 'rgba(18,45,69,0.07)' }}
        >
          <div className="grid h-full" style={cols}>
            {tabs.map(({ id, label, icon: Icon }) => (
              <span key={id} className={labelCls} style={{ color: 'var(--accent)' }}>
                <Icon size={20} />
                {label}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </nav>
  )
}
