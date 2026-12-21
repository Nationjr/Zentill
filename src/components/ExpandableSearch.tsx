import { useEffect, useLayoutEffect, useRef, type ReactNode } from 'react'
import { Search, X } from 'lucide-react'
import { AnimatePresence, animate, motion, useMotionTemplate, useMotionValue, useReducedMotion } from 'framer-motion'

interface Props {
  open: boolean
  onOpenChange: (open: boolean) => void
  value: string
  onChange: (value: string) => void
  placeholder?: string
  /** Content that shares the row while the search is closed (for example filter chips). */
  children?: ReactNode
}

const ICON = 36 // width of the icon button the field unrolls from

/**
 * A search icon that unrolls into a full field. The field is always full width and a clip
 * window reveals it from the icon outward, so only paint changes, never layout.
 */
export function ExpandableSearch({ open, onOpenChange, value, onChange, placeholder = 'Search', children }: Props) {
  const inputRef = useRef<HTMLInputElement>(null)
  const fieldRef = useRef<HTMLDivElement>(null)
  const widthRef = useRef(0)
  const reduce = useReducedMotion()
  const openRef = useRef(open)
  // How much of the field is still hidden on the left, in px. Closed = all but the icon.
  const hidden = useMotionValue(0)
  const clip = useMotionTemplate`inset(0px 0px 0px ${hidden}px round 12px)`

  useEffect(() => { openRef.current = open }, [open])

  // Keep the closed position correct whenever the row changes width.
  useLayoutEffect(() => {
    const el = fieldRef.current
    if (!el) return
    const measure = () => {
      widthRef.current = el.offsetWidth
      if (!openRef.current) hidden.set(Math.max(0, el.offsetWidth - ICON))
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [hidden])

  useEffect(() => {
    const target = open ? 0 : Math.max(0, widthRef.current - ICON)
    const controls = animate(hidden, target, reduce ? { duration: 0 } : { duration: 0.42, ease: [0.22, 1, 0.36, 1] })
    return () => controls.stop()
  }, [open, hidden, reduce])

  useEffect(() => {
    if (!open) return
    const t = window.setTimeout(() => inputRef.current?.focus(), reduce ? 0 : 180)
    return () => window.clearTimeout(t)
  }, [open, reduce])

  return (
    <div className="px-5 pb-3">
      <div className="relative flex h-9 items-center">
        <motion.div
          className="flex min-w-0 flex-1 gap-2 pr-11"
          initial={false}
          animate={{ opacity: open ? 0 : 1 }}
          transition={{ duration: reduce ? 0 : 0.15 }}
          aria-hidden={open}
        >
          {children}
        </motion.div>

        <motion.div
          ref={fieldRef}
          className="absolute inset-0 flex items-center rounded-xl"
          style={{ background: 'var(--surface-strong)', border: '1px solid var(--border)', clipPath: clip }}
        >
          <input
            ref={inputRef}
            value={value}
            onChange={e => onChange(e.target.value)}
            onKeyDown={e => { if (e.key === 'Escape') onOpenChange(false) }}
            tabIndex={open ? 0 : -1}
            aria-label="Search transactions"
            placeholder={placeholder}
            className="h-full min-w-0 flex-1 bg-transparent pl-3 pr-1 text-sm outline-none"
            style={{ color: 'var(--ink)' }}
          />
          <button
            type="button"
            onClick={() => onOpenChange(!open)}
            aria-label={open ? 'Close search' : 'Search transactions'}
            aria-expanded={open}
            className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl"
            style={{ color: 'var(--muted)' }}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={open ? 'x' : 's'}
                initial={{ opacity: 0, rotate: open ? -60 : 60, scale: 0.8 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: open ? 60 : -60, scale: 0.8 }}
                transition={{ duration: reduce ? 0 : 0.14 }}
                className="inline-flex"
              >
                {open ? <X size={16} /> : <Search size={16} />}
              </motion.span>
            </AnimatePresence>
          </button>
        </motion.div>
      </div>
    </div>
  )
}
