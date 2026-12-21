import { Check, QrCode } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'

export type ChargeState = 'idle' | 'waiting' | 'done'

interface Props {
  state: ChargeState
  /** Text shown in the idle state, for example "Charge $10.05 USDC". */
  label: string
  disabled?: boolean
  onClick: () => void
}

/** A sweeping highlight for "waiting". It reports no percentage, because none is known. */
export function WaitingSweep({ color = 'var(--accent)' }: { color?: string }) {
  const reduce = useReducedMotion()
  return (
    <motion.span
      aria-hidden
      className="absolute inset-y-0 left-0 w-2/5"
      style={{ background: `linear-gradient(90deg, transparent, ${color}, transparent)`, opacity: 0.55 }}
      initial={{ x: '-100%' }}
      animate={reduce ? { x: '60%' } : { x: ['-100%', '260%'] }}
      transition={reduce ? { duration: 0 } : { duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
    />
  )
}

/**
 * Charge button that becomes the progress bar while a payment is awaited, then settles back.
 * idle: solid button. waiting: calm track with a sweeping highlight. done: green fill, then idle.
 */
export function ChargeButton({ state, label, disabled, onClick }: Props) {
  const reduce = useReducedMotion()
  const waiting = state === 'waiting'
  const done = state === 'done'
  const swap = reduce ? { duration: 0 } : { duration: 0.28, ease: [0.22, 1, 0.36, 1] as const }

  return (
    <motion.button
      whileTap={{ scale: state === 'idle' ? 0.97 : 1 }}
      onClick={onClick}
      disabled={disabled || state !== 'idle'}
      aria-live="polite"
      aria-busy={waiting}
      className="relative h-14 w-full overflow-hidden rounded-2xl text-lg font-semibold"
      style={{ background: 'var(--accent)', opacity: disabled && state === 'idle' ? 0.6 : 1 }}
    >
      {/* Track that replaces the solid button while waiting */}
      <motion.span
        aria-hidden
        className="absolute inset-0"
        style={{ background: 'var(--surface-strong)' }}
        initial={false}
        animate={{ opacity: waiting ? 1 : 0 }}
        transition={swap}
      />
      {waiting && <WaitingSweep />}

      {/* Green fill on success */}
      <motion.span
        aria-hidden
        className="absolute inset-0 origin-left"
        style={{ background: '#1f9d62' }}
        initial={false}
        animate={{ scaleX: done ? 1 : 0 }}
        transition={reduce ? { duration: 0 } : { duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      />

      <motion.span
        className="absolute inset-0 flex items-center justify-center gap-2 text-white"
        initial={false}
        animate={{ opacity: state === 'idle' ? 1 : 0, y: state === 'idle' ? 0 : -8 }}
        transition={swap}
      >
        <QrCode size={20} /> {label}
      </motion.span>
      <motion.span
        className="absolute inset-0 flex items-center justify-center gap-2 text-sm"
        style={{ color: 'var(--ink)' }}
        initial={false}
        animate={{ opacity: waiting ? 1 : 0, y: waiting ? 0 : 8 }}
        transition={swap}
      >
        Waiting for payment
      </motion.span>
      <motion.span
        className="absolute inset-0 flex items-center justify-center gap-2 text-white"
        initial={false}
        animate={{ opacity: done ? 1 : 0, y: done ? 0 : 8 }}
        transition={swap}
      >
        <Check size={20} /> Payment received
      </motion.span>
    </motion.button>
  )
}
