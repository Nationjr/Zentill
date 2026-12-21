import { useEffect, useRef, useState } from 'react'
import { Download, Share, X } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

const isStandalone = () =>
  typeof window !== 'undefined' &&
  (window.matchMedia('(display-mode: standalone)').matches ||
    (navigator as Navigator & { standalone?: boolean }).standalone === true)

// iPhones and iPads cannot show an install prompt, so they get the manual steps instead.
const isIos = () =>
  typeof navigator !== 'undefined' && /iphone|ipad|ipod/i.test(navigator.userAgent)

// Sits just above the bottom nav (about 70px tall plus the phone's safe area), at the right
// edge, so it never covers the Settings tab.
const BOTTOM = 'calc(env(safe-area-inset-bottom, 0px) + 88px)'

export default function InstallPWA() {
  const [prompt, setPrompt] = useState<BeforeInstallPromptEvent | null>(null)
  const [installed, setInstalled] = useState(isStandalone)
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    if (isStandalone()) return

    const handler = (e: Event) => {
      e.preventDefault()
      setPrompt(e as BeforeInstallPromptEvent)
    }
    const onInstalled = () => {
      setInstalled(true)
      setPrompt(null)
      setOpen(false)
    }

    window.addEventListener('beforeinstallprompt', handler)
    window.addEventListener('appinstalled', onInstalled)
    return () => {
      window.removeEventListener('beforeinstallprompt', handler)
      window.removeEventListener('appinstalled', onInstalled)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    const onDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const ios = isIos()
  if (installed || (!prompt && !ios)) return null

  const install = () => {
    if (!prompt) return
    void (async () => {
      await prompt.prompt()
      const { outcome } = await prompt.userChoice
      if (outcome === 'accepted') setInstalled(true)
      setPrompt(null)
      setOpen(false)
    })()
  }

  return (
    <div ref={rootRef} className="fixed right-4 z-30" style={{ bottom: BOTTOM }}>
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label="Install Zentill"
            className="absolute bottom-full right-0 mb-2 w-60 rounded-2xl p-4 shadow-xl"
            style={{ background: 'var(--surface-strong)', border: '1px solid var(--border)', transformOrigin: 'bottom right' }}
            initial={{ opacity: 0, scale: 0.7, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.12 } }}
            transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 520, damping: 34, mass: 0.7 }}
          >
            <button
              onClick={() => setOpen(false)}
              aria-label="Close"
              className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-lg"
              style={{ color: 'var(--muted)' }}
            >
              <X size={14} />
            </button>
            <div className="display pr-6 text-sm font-bold" style={{ color: 'var(--ink)' }}>Install Zentill</div>
            {prompt ? (
              <>
                <p className="mb-3 mt-1 text-xs text-pretty" style={{ color: 'var(--muted)' }}>
                  Add it to your home screen to open it in one tap, full screen.
                </p>
                <button
                  onClick={install}
                  className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl text-sm font-semibold text-white"
                  style={{ background: 'linear-gradient(135deg, #04263d 0%, #0a5d94 100%)' }}
                >
                  <Download size={16} /> Install
                </button>
              </>
            ) : (
              <p className="mt-1 text-xs text-pretty" style={{ color: 'var(--muted)' }}>
                Tap <Share size={12} className="mx-0.5 inline align-text-bottom" /> Share in Safari, then choose
                {' '}<strong>Add to Home Screen</strong>.
              </p>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={() => setOpen(v => !v)}
        aria-label="Install Zentill"
        aria-expanded={open}
        className="flex h-11 w-11 items-center justify-center rounded-full text-white shadow-lg"
        style={{ background: 'linear-gradient(135deg, #04263d 0%, #0a5d94 100%)' }}
        initial={reduce ? false : { opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        whileTap={{ scale: 0.92 }}
        transition={{ type: 'spring', stiffness: 420, damping: 28 }}
      >
        <Download size={18} />
      </motion.button>
    </div>
  )
}
