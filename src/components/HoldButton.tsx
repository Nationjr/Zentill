import { useEffect, useRef, useState } from 'react'
import { animate, motion, useMotionValue, useReducedMotion, type AnimationPlaybackControls } from 'framer-motion'

interface Props {
  onConfirm: () => void
  disabled?: boolean
  /** True while the action is running (for example waiting on the wallet). */
  busy?: boolean
  label?: string
  holdingLabel?: string
  busyLabel?: string
  /** Seconds the button must be held. */
  duration?: number
}

/**
 * Hold to confirm. The fill follows the hold, and letting go early drains it back, so a
 * stray tap can never trigger the action. Keyboard: hold Space or Enter.
 */
export function HoldButton({
  onConfirm,
  disabled,
  busy,
  label = 'Hold to refund',
  holdingLabel = 'Keep holding',
  busyLabel = 'Refunding',
  duration = 0.9,
}: Props) {
  const progress = useMotionValue(0)
  const reduce = useReducedMotion()
  const playback = useRef<AnimationPlaybackControls | null>(null)
  const fired = useRef(false)
  const busyRef = useRef(false)
  const confirmRef = useRef(onConfirm)
  const [holding, setHolding] = useState(false)

  useEffect(() => { confirmRef.current = onConfirm }, [onConfirm])
  useEffect(() => { busyRef.current = !!busy }, [busy])

  const reset = () => {
    fired.current = false
    playback.current = animate(progress, 0, { duration: reduce ? 0 : 0.3 })
  }

  // Once the action finishes, make the button usable again.
  useEffect(() => {
    if (!busy && fired.current) {
      fired.current = false
      animate(progress, 0, { duration: 0.3 })
    }
  }, [busy, progress])

  useEffect(() => () => playback.current?.stop(), [])

  const start = () => {
    if (disabled || busy || fired.current) return
    playback.current?.stop()
    setHolding(true)
    playback.current = animate(progress, 1, {
      duration: reduce ? 0.5 : duration,
      ease: 'linear',
      onComplete: () => {
        fired.current = true
        setHolding(false)
        navigator.vibrate?.(15)
        confirmRef.current()
        // If the action never became busy (for example a validation error), free the button.
        window.setTimeout(() => { if (!busyRef.current) reset() }, 700)
      },
    })
  }

  const release = () => {
    if (fired.current) return
    playback.current?.stop()
    setHolding(false)
    // Drains back quickly, so it is obvious nothing happened.
    playback.current = animate(progress, 0, { duration: reduce ? 0 : 0.4, ease: [0.3, 0, 0.2, 1] })
  }

  return (
    <button
      type="button"
      disabled={disabled}
      aria-label={`${label}. Press and hold to confirm.`}
      onPointerDown={e => { e.currentTarget.setPointerCapture?.(e.pointerId); start() }}
      onPointerUp={release}
      onPointerCancel={release}
      onKeyDown={e => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); start() } }}
      onKeyUp={e => { if (e.key === ' ' || e.key === 'Enter') release() }}
      onBlur={release}
      onContextMenu={e => e.preventDefault()}
      className="relative flex-1 select-none overflow-hidden rounded-xl py-2.5 text-sm font-semibold text-white disabled:opacity-50"
      style={{ background: '#c0392b', touchAction: 'none', WebkitTouchCallout: 'none', WebkitUserSelect: 'none' }}
    >
      <motion.span aria-hidden className="absolute inset-0 origin-left" style={{ scaleX: progress, background: '#7a1f16' }} />
      <span className="relative">{busy ? busyLabel : holding ? holdingLabel : label}</span>
    </button>
  )
}
