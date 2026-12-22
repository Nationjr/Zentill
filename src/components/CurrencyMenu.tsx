import { useEffect, useRef, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'

interface Props {
  value: string
  options: string[]
  /** Optional full names, shown beside each code. */
  labels?: Record<string, string>
  onChange: (value: string) => void
}

/** Currency picker whose menu grows out of the button that was tapped. */
export function CurrencyMenu({ value, options, labels, onChange }: Props) {
  const [open, setOpen] = useState(false)
  const btnRef = useRef<HTMLButtonElement>(null)
  const rootRef = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    if (!open) return
    const onDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setOpen(false); btnRef.current?.focus() }
    }
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const toggle = () => setOpen(v => !v)

  return (
    <div ref={rootRef} className="relative mb-3 inline-block">
      <button
        ref={btnRef}
        type="button"
        onClick={toggle}
        aria-haspopup="listbox"
        aria-expanded={open}
        className="flex min-h-[36px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors"
        style={{ background: 'var(--surface-muted)', color: 'var(--muted)' }}
      >
        {value}
        <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: reduce ? 0 : 0.2 }} className="inline-flex">
          <ChevronDown size={12} />
        </motion.span>
      </button>
      <AnimatePresence>
        {open && (
          // The menu is centred under the button and grows from its top-centre, so it appears to come out of the button.
          <div className="absolute left-1/2 top-full z-20 mt-1.5 -translate-x-1/2">
            <motion.div
              role="listbox"
              className="max-h-72 w-[min(15rem,80vw)] overflow-y-auto rounded-xl py-1 shadow-lg"
              style={{ background: 'var(--surface-strong)', border: '1px solid var(--border)', transformOrigin: '50% 0%' }}
              initial={{ opacity: 0, scale: 0.55, y: -4 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.7, transition: { duration: 0.12 } }}
              transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 520, damping: 34, mass: 0.7 }}
            >
              {options.map((c, i) => (
                <motion.button
                  key={c}
                  type="button"
                  role="option"
                  aria-selected={c === value}
                  onClick={() => { onChange(c); setOpen(false) }}
                  className="flex min-h-[40px] w-full items-center gap-3 px-4 py-2 text-left text-sm transition-colors hover:bg-[var(--surface-muted)]"
                  style={{ color: c === value ? 'var(--accent)' : 'var(--ink)' }}
                  initial={{ opacity: 0, x: -4 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={reduce ? { duration: 0 } : { delay: 0.04 + Math.min(i, 8) * 0.025, duration: 0.18 }}
                >
                  <span className="w-10 flex-shrink-0 font-semibold tabular-nums">{c}</span>
                  {labels?.[c] && <span className="min-w-0 flex-1 truncate text-xs" style={{ color: 'var(--muted)' }}>{labels[c]}</span>}
                </motion.button>
              ))}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}
