## 🔗 Links

Live Demo: https://zentill.vercel.app
GitHub: https://github.com/Nationjr/Zentill
Factory Contract: None. Zentill uses a single contract, ArcPayCore, on Arc mainnet: 0x2A96Bbc34495Ec856747e6B49b7eD267F68425cC
Explorer: https://explorer.arc.io/address/0x2A96Bbc34495Ec856747e6B49b7eD267F68425cC

---

## ✨ Current Features

### Instant Checkout
- Merchant keys in an amount and a QR code appears instantly, with the Zentill logo in the centre
- Two QR modes: Address (works with any wallet) and Pre-filled (amount included, for wallets such as MetaMask, Trust and Coinbase Wallet)
- NFC tap payments for Android merchants using Chrome
- No card terminal and no customer app: customers pay from the wallet they already own

### Payment Processing
- Automatic payment detection: the app watches USDC transfers to the merchant wallet and shows a "Payment Received" screen
- Email receipts with amount, fee breakdown and an Arc Explorer link
- Currency conversion for 42 currencies (USD, EUR, GBP, NGN, GHS, KES, ZAR, INR and more), with a live / stale / offline rate indicator
- 0.5% fee added on top of the amount, so the merchant keeps what they charge
- One-tap refunds from transaction history: full amount back to the customer, no fee, one wallet confirmation

### Dashboard & Analytics
- Today summary: total processed, net profit and fees
- Transaction history with explorer links and CSV export
- Contract stat cards: Total Volume, Net Revenue, Tax Reserve, Platform Fees (these read the contract and do not change for QR payments)

### Settings
- Tax percentage, supplier address and share, and the merchant's fee address

### Security & UX
- Non-custodial for QR payments: funds go straight from the customer's wallet to the merchant's wallet
- Wallet connection through ConnectKit with injected wallets (browser extensions and wallet in-app browsers)
- Installable as a PWA, with an animated splash screen
- Receipt API with rate limiting, input checks and security headers
- Responsive, mobile-first design with Tailwind CSS

### Smart Contract (ArcPayCore)
- Role-based access (admin and cashier), reentrancy protection and safe USDC transfers
- Payment splits for fee, supplier, tax and merchant, with the fee shared 60/40 between the platform and the merchant's fee address
- Pull-based withdrawals; EIP-712 batch settlement exists in the contract but is not used by the app
- Internal security review completed; no independent audit yet

---

## 🚀 Upcoming Features (planned, not built yet)

### Automatic Fee Split
- Per-merchant splitter contracts created by a factory, so every payment is split on-chain
- Fees reach the platform and the merchant's fee address automatically

### Synced History
- Payments and Settings tied to the connected wallet, shown on any device
- History that lists only payments made with the app

### Payments & Payouts
- Check the amount received against the amount charged
- More currencies
- USDC-to-cash off-ramp for merchants

### Trust & Scale
- Independent security audit
- More reliable network connections with additional RPC providers

---

## 🛠️ Tech Stack

Frontend:
- React 18 + Vite + TypeScript
- Tailwind CSS, Framer Motion, Lucide React icons
- wagmi v2, viem and ConnectKit
- qrcode (QR rendering) and the Web NFC API

Blockchain:
- Solidity (Foundry) with OpenZeppelin Contracts
- Arc mainnet (chain ID 5042), USDC as the payment token and gas token

Backend & Deployment:
- Vercel (frontend and the serverless receipt function)
- Nodemailer with Gmail SMTP for email receipts
- GitHub for source control

---

## 🏗️ Architecture Highlights

### Non-custodial Payments
- QR and NFC payments are plain USDC transfers from the customer to the merchant
- The app never holds funds or private keys

### On-Chain Features
- Payment detection from USDC Transfer events on Arc
- Contract accounting for splits, fees, tax reserves and withdrawals
- USDC as the native gas currency on Arc

### Device-Side Data
- Sales history and Settings are saved in the browser on each device
- Receipts are sent through a rate-limited serverless function; customer emails are not stored

---

## 🧪 How to Test

1. Open https://zentill.vercel.app (on a phone, add it to the home screen to install it)
2. Connect a wallet that holds a small amount of USDC on Arc mainnet
3. Add Arc mainnet to your wallet if it is missing:
   - RPC: https://rpc.mainnet.arc.io
   - Chain ID: 5042
   - Currency: USDC
   - Explorer: https://explorer.arc.io
4. Key in a small amount and tap Charge
5. Scan the QR with a second wallet and pay
6. Watch the "Payment Received" screen and the email receipt (enter an email address first)
7. Open Analytics, find the payment and try a refund

This is mainnet, so payments and refunds use real USDC. Keep amounts small while testing.

---

## Why Arc?

- USDC is the gas token, so merchants and customers only ever need USDC and no second token
- Stable, predictable fees, which suits small point-of-sale payments
- Sub-second finality, so a payment is confirmed on the merchant's screen almost at once
- Built by Circle, with USDC support from the start
