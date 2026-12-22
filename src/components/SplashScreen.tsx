import { motion, useReducedMotion } from 'framer-motion'

// Width of the logo block. The mark, name and slogan are sized as percentages of this, so the
// whole lockup stays in proportion and stays a moderate size on both phones and laptops.
const BLOCK_WIDTH = 'clamp(198px, 50vw, 271px)'

const EASE_OUT = [0.22, 1, 0.36, 1] as const

export function SplashScreen() {
  const reduce = useReducedMotion()
  const still = { duration: 0 }

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.03 }}
      transition={{ duration: 0.5, ease: 'easeInOut' }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden"
      style={{ background: '#012031 url(/splash-bg.jpg) center / cover no-repeat' }}
      role="status"
      aria-label="Zentill. Your phone is the till."
    >
      <div style={{ width: BLOCK_WIDTH }}>
        {/* 1. The Z mark: springs in over a soft glow, then a light sweeps across it */}
        <motion.div
          className="relative mx-auto"
          style={{ width: '54.07%' }}
          initial={reduce ? false : { opacity: 0, scale: 0.7, y: 14, filter: 'blur(8px)' }}
          animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
          transition={reduce ? still : { type: 'spring', stiffness: 170, damping: 16, delay: 0.1 }}
        >
          <motion.span
            aria-hidden
            className="absolute rounded-full"
            style={{ inset: '-35%', background: 'radial-gradient(circle, rgba(0,150,230,0.5) 0%, transparent 65%)' }}
            animate={reduce ? { opacity: 0.5 } : { opacity: [0.35, 0.85, 0.35], scale: [0.95, 1.08, 0.95] }}
            transition={reduce ? still : { duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
          />
          <img src="/splash-mark.png" alt="" draggable={false} className="relative block w-full select-none" />
          {!reduce && (
            <motion.span
              aria-hidden
              className="absolute inset-0"
              style={{
                WebkitMaskImage: 'url(/splash-mark.png)',
                maskImage: 'url(/splash-mark.png)',
                WebkitMaskSize: '100% 100%',
                maskSize: '100% 100%',
                backgroundImage: 'linear-gradient(105deg, transparent 38%, rgba(0,140,230,0.9) 50%, transparent 62%)',
                backgroundSize: '260% 100%',
                backgroundRepeat: 'no-repeat',
              }}
              initial={{ backgroundPositionX: '130%' }}
              animate={{ backgroundPositionX: '-30%' }}
              transition={{ delay: 0.95, duration: 0.9, ease: 'easeInOut' }}
            />
          )}
        </motion.div>

        {/* 2. The name wipes in from the left */}
        <motion.img
          src="/splash-name.png"
          alt=""
          draggable={false}
          className="block w-full select-none"
          style={{ marginTop: '3.78%' }}
          initial={reduce ? false : { opacity: 0, x: -12, clipPath: 'inset(0 100% 0 0)' }}
          animate={{ opacity: 1, x: 0, clipPath: 'inset(0 0% 0 0)' }}
          transition={reduce ? still : { delay: 0.5, duration: 0.75, ease: EASE_OUT }}
        />

        {/* 3. The slogan opens outward from the centre */}
        <motion.img
          src="/splash-slogan.png"
          alt=""
          draggable={false}
          className="block select-none"
          style={{ width: '100.4%', marginLeft: '-0.2%', marginTop: '3.78%' }}
          initial={reduce ? false : { opacity: 0, y: 10, clipPath: 'inset(0 50% 0 50%)' }}
          animate={{ opacity: 1, y: 0, clipPath: 'inset(0 0% 0 0%)' }}
          transition={reduce ? still : { delay: 1.05, duration: 0.7, ease: EASE_OUT }}
        />
      </div>

      {/* Loading dots */}
      <div
        className="absolute left-1/2 flex -translate-x-1/2 gap-2.5"
        style={{ bottom: 'calc(env(safe-area-inset-bottom, 0px) + 7vh)' }}
        aria-hidden
      >
        {[0, 1, 2].map(i => (
          <motion.span
            key={i}
            className="block h-2 w-2 rounded-full"
            style={{ background: 'rgba(255,255,255,0.95)' }}
            animate={reduce ? { opacity: 0.8 } : { opacity: [0.3, 1, 0.3], scale: [0.85, 1.2, 0.85] }}
            transition={reduce ? still : { duration: 1.2, repeat: Infinity, ease: 'easeInOut', delay: i * 0.2 }}
          />
        ))}
      </div>
    </motion.div>
  )
}
