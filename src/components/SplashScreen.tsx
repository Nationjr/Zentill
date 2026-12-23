import { motion, useReducedMotion } from 'framer-motion'

// Logo reveal, 3 seconds. Timeline:
//   0.00 - 0.25  the Z mark fades in, centred
//   0.25 - 0.92  the mark holds still
//   0.92 - 1.08  the mark slides left to its place in the lockup
//   1.08 - 1.83  "e n t i l l" wipe in one by one, 0.12 s apart
//   1.83 - 3.00  the finished "Zentill" lockup holds
// No bounce, overshoot, rotation or glow.

// Artwork measurements (px in the source image): the wordmark is 138 tall, the mark is scaled to match
const H = 138
const MARK_W = 252 * (H / 275)
const GAP = 12
const LETTERS_W = 377
const ROW_W = MARK_W + GAP + LETTERS_W
const pct = (n: number) => `${(n / ROW_W) * 100}%`

// "entill" is one image; each letter shows its own slice of it
const LETTERS = [
  { x: 0, w: 97 },    // e
  { x: 97, w: 97 },   // n
  { x: 194, w: 68 },  // t
  { x: 262, w: 41 },  // i
  { x: 303, w: 41 },  // l
  { x: 344, w: 33 },  // l
]

// Start with the whole lockup shifted right so the mark alone sits in the middle of the screen
const START_OFFSET = `${((ROW_W - MARK_W) / 2 / ROW_W) * 100}%`

const EASE_OUT = [0.16, 1, 0.3, 1] as const
const EASE_IN_OUT = [0.65, 0, 0.35, 1] as const

export function SplashScreen() {
  const still = useReducedMotion()   // people who turn motion off see the finished logo straight away

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden"
      style={{ background: 'linear-gradient(100deg, #041826 0%, #06324d 45%, #044f7c 100%)' }}
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      role="status"
      aria-label="Zentill"
    >
      <motion.div
        className="relative"
        style={{ width: 'clamp(230px, 64vw, 330px)', aspectRatio: `${ROW_W} / ${H}` }}
        initial={still ? false : { x: START_OFFSET }}
        animate={{ x: '0%' }}
        transition={{ delay: 0.92, duration: 0.16, ease: EASE_IN_OUT }}
      >
        <motion.img
          src="/splash-mark.png"
          alt=""
          draggable={false}
          className="absolute bottom-0 left-0 block select-none"
          style={{ width: pct(MARK_W), height: '100%' }}
          initial={still ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.25, ease: EASE_OUT }}
        />

        {LETTERS.map((l, i) => (
          <motion.div
            key={i}
            aria-hidden
            className="absolute top-0"
            style={{
              left: pct(MARK_W + GAP + l.x),
              width: pct(l.w),
              height: '100%',
              backgroundImage: 'url(/splash-entill.png)',
              backgroundRepeat: 'no-repeat',
              backgroundSize: `${(LETTERS_W / l.w) * 100}% 100%`,
              backgroundPosition: `${(l.x / (LETTERS_W - l.w)) * 100}% 0`,
            }}
            initial={still ? false : { opacity: 0, clipPath: 'inset(0 100% 0 0)' }}
            animate={{ opacity: 1, clipPath: 'inset(0 0% 0 0)' }}
            transition={{ delay: 1.08 + i * 0.12, duration: 0.13, ease: 'easeOut' }}
          />
        ))}
      </motion.div>
    </motion.div>
  )
}
