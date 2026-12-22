# Zentill: Features and How It Works (for the motion video)

## Part 1. Every feature

### Checkout
1. **Wallet connection**: the merchant connects their crypto wallet (ConnectKit).
2. **POS keypad**: big number keys to type the amount.
3. **Currency picker**: 42 currencies (USD, EUR, GBP, NGN, GHS, KES, ZAR, INR and more), with a live USDC line under the amount.
4. **Rate status**: a dot that shows "Live", "stale" or "offline" rates (checked every 60 seconds).
5. **Fee preview**: amount + 0.5% fee = what the customer pays. The merchant keeps the full amount they keyed in.
6. **Instant QR code**: appears the moment you tap Charge, with the Zentill logo in the middle.
7. **Two QR modes**: "Address" (works with any wallet) and "Pre-filled" (amount included, for wallets like MetaMask, Trust and Coinbase Wallet).
8. **Tip buttons**: No tip, +5%, +10%, +15%.
9. **NFC tap payment**: Android merchants using Chrome can tap phones instead of showing a QR.
10. **Copy address button**: one tap copies the payment address.
11. **Receipt email field**: optional customer email, entered before they pay.

### Payment and receipt
12. **Automatic payment detection**: a "Waiting for payment" indicator, then the app spots the USDC arriving.
13. **"Payment Received" screen**: a green success screen the merchant dismisses with OK.
14. **Mark as paid manually**: a fallback button on the Address tab.
15. **Email receipt**: amount, fee breakdown, time and an Arc Explorer link, sent to the customer.

### Analytics
16. **Today summary**: total processed, net profit, platform fees and refunded today.
17. **Stat cards**: Total Volume, Net Revenue, Tax Reserve and Platform Fees (read from the contract), plus Total Refunded.
18. **Transaction history**: every sale with explorer links, and an "All sales" or "Refunded only" filter.
19. **CSV exports**: one for sales and one for refunds.

### Refunds
20. **Refund button on every sale**: full or partial amount, no fee, one wallet confirmation.
21. **Small "Are you sure?" window**: it does not cover the whole screen.
22. **Remaining balance**: each sale shows "Refunded $X, can still refund $Z", so you can't over-refund.
23. **Retry protection**: a refund waiting for confirmation is counted, with a "Check status" button.
24. **Refund receipt email**: the customer gets the refunded amount, the items or reason, and the balance left.

### Settings and extras
25. **Settings**: tax percentage, supplier address and share, and the merchant fee address, with a colored bar showing how a sale splits.
26. **Installable app (PWA)**: add it to the phone's home screen so it opens full screen.
27. **Animated splash screen**: the USDC mark and "Zentill".
28. **Built on Arc with USDC**: USDC is the payment token and the gas token, so only USDC is needed.
29. **Non-custodial**: money goes straight from the customer's wallet to the merchant's wallet. The app never holds funds.

---

## Part 2. How it works, from connecting a wallet to the receipt

Each step is one beat or scene in the video.

| # | What happens | What the viewer sees | On-screen text |
|---|---|---|---|
| 1 | The app opens | Animated splash: USDC mark and "Zentill" | Zentill |
| 2 | The merchant connects their wallet | Tap "Connect Wallet", pick a wallet, address appears in the header | Connect your wallet |
| 3 | (One-time) set up Settings | Gear icon, fill tax and fee address, the colored split bar updates | Set it once |
| 4 | The merchant types the amount | Keypad taps, "$25.00" grows, then they switch currency to NGN | Key in the amount |
| 5 | The app converts and adds the fee | Live USDC line, "+0.5% fee", "Customer pays $25.13" | You keep every dollar you charge |
| 6 | The merchant taps Charge | The QR code pops up with the Zentill logo in the middle | Charge. QR in a second. |
| 7 | The merchant adds the customer's email (optional) | Email field filled in, tip buttons shown | Receipt by email |
| 8 | The customer scans and pays | A second phone scans, the wallet opens, the customer confirms | Scan. Pay. Done. |
| 8b | (Alternative) NFC tap | Two Android phones touch, the wallet opens on the customer's phone | Or tap to pay |
| 9 | The app detects the payment | "Waiting for payment" spinner turns into a green "Payment Received" screen | Payment received |
| 10 | The customer gets the receipt | Email arrives with amount, fee, time and an Arc Explorer button | Instant receipt |
| 11 | The sale appears in Analytics | Tab slides to Analytics, Today totals and history update | Every sale, tracked |
| 12 | A customer returns one item | Tap "Refund" on the sale, type the smaller amount, small confirm window | Refund just one item |
| 13 | The refund and its receipt | Wallet confirms once, history shows "Refunded $X, can still refund $Z", refund email arrives | Refunded. Receipt sent. |
| 14 | The close | Logo, tagline and the live link | Accept USDC with just a phone |

### One-sentence version of the flow
Connect your wallet, key in the amount, show the QR, the customer pays from any wallet, the app confirms it and emails a receipt, and you can see it in Analytics or refund part of it later.

### Keep the video accurate
- Say 42 currencies, not "any currency".
- NFC is Android Chrome only.
- Don't say the 0.5% fee is split automatically onchain. QR payments go wallet to wallet.
- The onchain stat cards (Total Volume, Net Revenue, Tax Reserve, Platform Fees) do not change for QR payments. Show the Today section and the history instead.
- Refunds come from the merchant's own wallet and need one confirmation.
