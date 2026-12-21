import { motion } from 'framer-motion'

// The artwork is 9:16. This is its width when scaled to cover any screen.
const COVER_WIDTH = 'max(100vw, 56.25dvh)'

// Centers of the three loading dots, as a share of the artwork (where the old static dots sat).
const DOTS = [46.35, 49.91, 53.65]

export function SplashScreen() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.03 }}
      transition={{ duration: 0.5, ease: 'easeInOut' }}
      className="fixed inset-0 z-50 overflow-hidden"
      style={{ background: '#04263d' }}
      role="status"
      aria-label="Loading Zentill"
    >
      <motion.div
        className="absolute left-1/2 top-1/2"
        style={{
          width: COVER_WIDTH,
          aspectRatio: '9 / 16',
          x: '-50%',
          y: '-50%',
          backgroundImage: 'url(/splash-bg.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
        initial={{ opacity: 0, scale: 1.06 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        {DOTS.map((left, i) => (
          <motion.span
            key={left}
            className="absolute rounded-full"
            style={{
              left: `${left}%`,
              top: '89.7%',
              width: '1.5%',
              aspectRatio: '1 / 1',
              transform: 'translate(-50%, -50%)',
              background: 'rgba(255,255,255,0.95)',
            }}
            animate={{ opacity: [0.3, 1, 0.3], scale: [0.85, 1.2, 0.85] }}
            transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut', delay: i * 0.2 }}
          />
        ))}
      </motion.div>
    </motion.div>
  )
}
