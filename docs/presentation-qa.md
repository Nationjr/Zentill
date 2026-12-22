# Zentill: Questions You May Be Asked

Short, honest answers you can say out loud. Where the app is not finished yet, say so plainly. Judges trust that more than a bluff.

---

## The idea

**1. Why would a merchant use this instead of a card terminal?**
No terminal, no merchant account, no 2 to 3% taken out of the sale, and no chargebacks. The merchant needs only a phone and a wallet.

**2. How is this different from Binance Pay or Coinbase Commerce?**
The customer needs no account and no particular app. They pay from any self-custody wallet. The money goes straight to the merchant's own wallet, so Zentill never holds it.

**3. Customers need USDC on Arc. Isn't that a tiny market today?**
Yes, it is early. The first users are people who already hold stablecoins and want to spend them: cross-border buyers, expats, and merchants where cards fail. USDC can be bridged to Arc with Circle's tools.

**4. How does the merchant turn USDC into cash?**
That part is not built. Today the merchant can send USDC to an exchange or an off-ramp. A built-in cash-out is on the roadmap.

**5. Why Arc?**
USDC is the gas token, so there is no second token to buy. Fees are predictable and settlement is fast, which suits a checkout counter.

**6. What is the business model?**
A 0.5% fee added on top of each charge. The merchant keeps the full amount they typed in.

---

## Money and fees

**7. Where does the 0.5% fee actually go?**
Say this plainly: the app shows the fee, but a QR payment goes wallet to wallet, so the fee is not sent onchain automatically yet. The 60/40 split (60% platform, 40% merchant's fee address) happens inside the contract when a payment is routed through it. Making QR payments split automatically is the next step.

**8. How do refunds work?**
One tap on a transaction in Analytics. A small window asks "Are you sure?", then the customer gets back everything they paid, with no fee. It is one wallet confirmation, sent from the merchant's wallet.

**9. What if the customer pays the wrong amount?**
Pre-filled mode checks the amount within 2%. In Address mode the customer types the amount, and the app confirms on any incoming USDC payment, so the merchant should check the amount on the success screen. Exact-amount matching is on the roadmap.

**10. What about fraud or chargebacks?**
Onchain payments are final, so there are no chargebacks. Refunds are the merchant's choice.

---

## Security and trust

**11. Is the contract audited?**
It had several rounds of internal security review and the serious findings were fixed. It has not had an independent third-party audit, and I would get one before it handles real volume.

**12. Do you hold the merchant's money?**
No. QR payments go straight from the customer's wallet to the merchant's wallet. The app never holds funds or private keys.

**13. What data do you store?**
Sales history and Settings are saved in the browser on the merchant's device. The customer's email is used only to send the receipt through a serverless function and is not stored.

**14. What stops someone abusing the receipt email service?**
It checks the request origin, validates every field, cleans the text, and limits each address to a few requests a minute.

---

## How it works

**15. How does the app know a payment arrived?**
It watches USDC transfer events to the merchant's wallet on Arc and shows the success screen the moment one matches.

**16. Which wallets work?**
Address mode works with essentially any wallet. Pre-filled mode works in MetaMask, Trust and Coinbase Wallet, but Rabby and Bybit can't read it. Binance's in-app scanner doesn't read either.

**17. Does NFC work on iPhone?**
No. NFC tap needs an Android phone with Chrome. Everyone else uses the QR code.

**18. Which currencies can be keyed in?**
42 currencies, including USD, EUR, GBP, NGN, GHS, KES, ZAR, INR and AED. Rates come from Coinbase's public rates feed, which moves roughly every minute, and are checked every minute. If it is unavailable, a source that updates once a day is used instead.

**19. Does it work offline?**
No. It needs an internet connection to watch for payments.

**20. What if the network or RPC fails?**
The app currently uses a single Arc mainnet RPC endpoint, so an outage there would stop payment detection. Adding backup endpoints is a small fix.

**21. Can I see my history on another device?**
Not yet. History is saved per device. Syncing it by wallet is planned.

---

## Readiness

**22. Has it been used with real money?**
The contract is deployed on Arc mainnet. Test a small real payment and a small refund before you present, so you can answer this truthfully.

**23. Who is responsible for regulation and KYC?**
The app has none built in. Merchants are responsible for their local rules. Anyone running it for other merchants should take legal advice.

**24. What is next?**
1. Fees that split automatically on every QR payment, using a per-merchant splitter contract.
2. History and Settings synced by wallet.
3. Exact-amount matching and more currencies.
4. A cash-out option for merchants.

**25. How was it built?**
Through conversation in Arc Studio: the Solidity contract, its security review, the React app, the receipt function and the deployment.

---

## If you get stuck

- Do not guess. Say "That is not built yet, and here is the plan."
- Bring the answer back to the four points: no terminal, no customer app, QR in seconds, the merchant keeps what they charge.
