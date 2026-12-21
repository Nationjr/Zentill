import { type ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

interface Props {
  loading: boolean
  children: ReactNode
  /** Reserve space so nothing shifts when the content arrives. */
  minWidth?: number | string
  minHeight?: number | string
  radius?: number
  className?: string
}

/**
 * Shimmer placeholder that hands off to real content: the shimmer fades out while the
 * content sharpens in, so there is never a hard swap. Only opacity, blur and a small
 * transform are animated, so layout never moves.
 */
export function SkeletonHandoff({ loading, children, minWidth, minHeight, radius = 8, className }: Props) {
  const reduce = useReducedMotion()
  const ease = [0.22, 1, 0.36, 1] as const

  return (
    <span
      className={`relative inline-block align-middle ${className ?? ''}`}
      style={{ minWidth, minHeight }}
      aria-busy={loading}
    >
      <motion.span
        className="inline-block"
        initial={false}
        animate={{ opacity: loading ? 0 : 1, filter: loading ? 'blur(6px)' : 'blur(0px)', y: loading ? 3 : 0 }}
        transition={reduce ? { duration: 0 } : { duration: 0.4, ease }}
      >
        {children}
      </motion.span>
      <motion.span
        aria-hidden
        className="zt-skeleton pointer-events-none absolute inset-0"
        style={{ borderRadius: radius }}
        initial={false}
        animate={{ opacity: loading ? 1 : 0 }}
        transition={reduce ? { duration: 0 } : { duration: 0.3, delay: loading ? 0 : 0.06 }}
      />
    </span>
  )
}
