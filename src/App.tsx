import './utils/storageMigration'
import { useState, useEffect } from 'react'
import { ConnectKitButton } from 'connectkit'
import { motion, AnimatePresence } from 'framer-motion'
import { SplashScreen } from './components/SplashScreen'
import { ShoppingBag, BarChart2, Settings as SettingsIcon } from 'lucide-react'
import { TabBar, type TabItem } from './components/TabBar'
import { POSKeypad } from './components/POSKeypad'
import { SettingsPanel } from './components/SettingsPanel'
import { AnalyticsTab } from './components/AnalyticsTab'
import InstallPWA from './components/InstallPWA'

// Contract wiring — replace with mainnet contract address after deployment
import coreArtifact from '../contracts/out/ArcPayCore.sol/ArcPayCore.json'
const CONTRACT_ADDRESS = '0x2A96Bbc34495Ec856747e6B49b7eD267F68425cC' as `0x${string}` // TODO: replace with Arc mainnet address
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const CONTRACT_ABI = coreArtifact.abi as any[]

const SETTINGS_KEY = 'zentill_settings'

interface AppSettings {
  supplierAddress: string
  supplierBps: number
  taxBps: number
  yieldEnabled: boolean
  merchantFeeRecipient: string
}

const defaultSettings: AppSettings = {
  supplierAddress: '',
  supplierBps: 7000,
  taxBps: 1000,
  yieldEnabled: false,
  merchantFeeRecipient: '',
}

type Tab = 'pos' | 'analytics' | 'settings'

const TABS: readonly TabItem<Tab>[] = [
  { id: 'pos', icon: ShoppingBag, label: 'POS' },
  { id: 'analytics', icon: BarChart2, label: 'Analytics' },
  { id: 'settings', icon: SettingsIcon, label: 'Settings' },
]

export default function App() {
  const [splash, setSplash] = useState(true)
  const [tab, setTab] = useState<Tab>('pos')

  useEffect(() => {
    const t = setTimeout(() => setSplash(false), 2500)
    return () => clearTimeout(t)
  }, [])
  const [settings, setSettings] = useState<AppSettings>(() => {
    try {
      return { ...defaultSettings, ...(JSON.parse(localStorage.getItem(SETTINGS_KEY) ?? '{}') as AppSettings) }
    } catch { return defaultSettings }
  })

  const saveSettings = (s: AppSettings) => {
    setSettings(s)
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(s))
  }

  return (
    <>
    <AnimatePresence>
      {splash && <SplashScreen key="splash" />}
    </AnimatePresence>
    <div className="min-h-dvh flex flex-col" style={{ background: 'var(--bg-gradient)' }}>
      {/* Header */}
      <header className="sticky top-0 z-20 px-4 py-3 flex items-center justify-between" style={{ background: 'var(--surface-strong)', borderBottom: '1px solid var(--border)', backdropFilter: 'blur(12px)' }}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center shadow-md" style={{ background: 'linear-gradient(135deg, #04263d 0%, #0a5d94 100%)' }}>
            <img src="/logo-mark.png" alt="" width={22} height={23} draggable={false} className="select-none" />
          </div>
          <span className="font-extrabold text-base tracking-tight" style={{ color: 'var(--ink)', fontSize: '1.05rem' }}>Zentill POS</span>
        </div>
        <ConnectKitButton />
      </header>

      {/* Content */}
      <main className="flex-1 px-4 pt-5">
        <AnimatePresence mode="wait">
          {tab === 'settings' ? (
            <motion.div key="settings" initial={{ x: 40, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -40, opacity: 0 }} transition={{ duration: 0.2 }}>
              <SettingsPanel settings={settings} onSave={saveSettings} onBack={() => setTab('pos')} />
            </motion.div>
          ) : tab === 'pos' ? (
            <motion.div key="pos" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }}>
              <POSKeypad
                contractAddress={CONTRACT_ADDRESS}
                contractAbi={CONTRACT_ABI}
                supplierAddress={settings.supplierAddress}
                taxBps={settings.taxBps}
                supplierBps={settings.supplierBps}
                onNavigateSettings={() => setTab('settings')}
              />
            </motion.div>
          ) : (
            <motion.div key="analytics" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }}>
              <AnalyticsTab contractAddress={CONTRACT_ADDRESS} contractAbi={CONTRACT_ABI} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Bottom nav */}
      <TabBar tabs={TABS} active={tab} onChange={setTab} />
    </div>
    <InstallPWA />
    </>
  )
}
