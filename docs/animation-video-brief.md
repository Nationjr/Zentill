# Zentill: Animated Explainer Video Brief

Everything you need to plan, make and publish a 60 second animated video about the app.

---

## 1. The basics

| Item | Choice |
|---|---|
| Goal | Make a viewer understand in one minute: a merchant can accept USDC with just a phone |
| Length | 60 seconds (plus a 30 second cutdown and a 15 second teaser) |
| Style | Flat 2D motion graphics, clean and friendly, no realistic people |
| Format | 1920 x 1080, 30 fps, MP4 (H.264). Also export 1080 x 1920 (9:16) for Reels and TikTok |
| Voice | One calm, confident voiceover, plus burned-in captions |
| Tone | Simple, warm, a little bold. Never technical |
| Call to action | "Try it now: zentill.vercel.app" |

**Brand**
- Colors: blue `#3d7cc9`, deep navy `#122d45`, white, soft grey `#f4f7fb`, success green `#22a06b`
- Font: Montserrat (Bold for headlines, Medium for captions)
- Logo: the Zentill Z-with-checkmark mark on a deep blue gradient (`brand/logo.png`, `brand/icon.png`, `public/logo-mark.png`)
- Motion feel: smooth ease-out, elements slide and pop in 0.3 to 0.5 seconds, nothing bounces wildly

---

## 2. Storyboard (60 seconds)

| # | Time | On screen | Motion | Voiceover | On-screen text |
|---|---|---|---|---|---|
| 1 | 0:00-0:05 | Blue background. The Zentill logo disc spins in and settles | Disc scales from 0 with a soft ring pulse | "Getting paid shouldn't need a card machine." | `Zentill` |
| 2 | 0:05-0:14 | A shop counter with a crossed-out card terminal, a bank card, and a stack of fees | Items slide in, then red crosses stamp over them | "Terminals, bank accounts, fees, waiting days to get your money." | `Terminals. Fees. Delays.` |
| 3 | 0:14-0:22 | A single phone appears, glowing. The USDC coin lands on it | Phone rises from the bottom, coin drops in with a ring | "With Zentill, all a merchant needs is a phone." | `Just a phone.` |
| 4 | 0:22-0:32 | Phone shows the keypad. Digits type "5", "0", "0". Currency chip flips USD to NGN. The USDC line updates | Finger taps, number ticks, chip flips | "Key in the amount, in dollars or your local currency." | `USD, EUR, GBP, NGN, ARS` |
| 5 | 0:32-0:42 | A QR code with the logo in the middle pops up. A second phone slides in and scans it. Wallet icons orbit | QR draws in module by module, scan line sweeps | "A QR code appears instantly. Customers scan it with the wallet they already have." | `No app. No account.` |
| 6 | 0:42-0:50 | USDC coins fly from the second phone to the first. Green check bursts. A receipt email flies out | Arc-shaped coin path, check pops, envelope floats away | "The payment lands in seconds. The app confirms it and emails a receipt." | `Confirmed. Receipt sent.` |
| 7 | 0:50-0:55 | Analytics screen: a bar chart grows, history list, a small Refund chip | Bars rise, list rows slide in | "Track every sale, export your records, refund in one tap." | `Analytics. CSV. Refunds.` |
| 8 | 0:55-1:00 | Logo returns centered. Tagline and URL fade in | Logo settles, text fades up | "Zentill. Accept USDC anywhere." | `zentill.vercel.app` |

**Optional beat (insert in scene 6 if you have 3 extra seconds):** two phones touching with a ripple, text `Android: tap to pay with NFC`.

---

## 3. Full voiceover script (about 120 words)

> Getting paid shouldn't need a card machine.
> Terminals, bank accounts, fees, waiting days to get your money.
> With Zentill, all a merchant needs is a phone.
> Key in the amount, in dollars or your local currency.
> A QR code appears instantly. Customers scan it with the wallet they already have.
> The payment lands in seconds. The app confirms it and emails a receipt.
> Track every sale, export your records, refund in one tap.
> Zentill. Accept USDC anywhere.

**Reading notes:** warm and steady, about 150 words per minute. Pause a beat after "card machine" and after "just a phone".

---

## 4. Say it accurately

Safe to say:
- A QR appears instantly and any wallet that holds USDC on Arc can pay
- The app detects the payment and emails a receipt
- Key in any of 42 currencies, for example USD, EUR, GBP, NGN, GHS, KES, ZAR, INR (not "any currency")
- Analytics, CSV export, and one-tap refunds
- NFC tap works on Android Chrome only
- It runs on Arc mainnet and settles in seconds

Do not say:
- "150+ currencies" (it is five)
- "Fees are split automatically onchain" (the QR payment goes wallet to wallet and the fee is not sent onchain yet)
- "Works with every wallet scanner" (some exchange apps, such as Binance, will not read it)
- "Works on iPhone with NFC" (NFC is Android only)

---

## 5. Assets to prepare

| Asset | Source |
|---|---|
| Logo (SVG and PNG) | `brand/logo.png`, `brand/icon.png`, `public/logo-mark.png` in the repo |
| App screens | Screenshots from your phone: keypad, QR, success screen, Analytics, Refund window |
| Phone frame | Free mockups from Figma or Canva |
| Icons (coin, check, envelope, wallet) | Lucide or Phosphor, tinted to the brand colors |
| Wallet logos (MetaMask, Trust, Rabby, Coinbase Wallet, OKX) | Each brand's press page. Check their usage rules |
| Voiceover | Record yourself, or use a text-to-speech voice you have the licence to use |
| Music | A royalty-free upbeat, minimal track around 100 BPM, kept low under the voice |
| Sound effects | Soft tap, coin ping, success chime, whoosh |

---

## 6. Tools (pick one path)

- **Easiest:** Canva Video or CapCut. Use the storyboard table, drop in screenshots, add motion presets, record the voiceover.
- **More control:** Figma for the frames, then LottieFiles or Jitter for the motion.
- **Professional:** After Effects or Rive.
- **Use the live app:** screen-record the real flow on your phone for scenes 4 to 7 and place it inside the phone frame. This is the most convincing option.

---

## 7. Production checklist

1. Lock the script and time it by reading it aloud
2. Record the voiceover first, then animate to it
3. Build the 8 scenes at 1920 x 1080 with 100 px safe margins
4. Add captions (white text, navy pill behind) for viewers watching on mute
5. Mix: voice at the top, music about 15 dB lower, effects on the actions
6. Export 16:9 (MP4), then re-frame for 9:16
7. Make the 30 second cutdown: scenes 1, 3, 5, 6, 8
8. Make the 15 second teaser: scenes 3, 5, 6 with the URL
9. Watch once on a phone with the sound off and once with it on

---

## 8. Where to use it

- Pin it on your site and at the top of the GitHub README
- The demo or hackathon submission page
- Social posts (X, LinkedIn, Instagram, TikTok)
- The first slide of your presentation, as a looping background

---

## 9. Optional: AI video tools

If you use an AI video generator, give it each scene as a separate prompt: "flat 2D motion graphics, blue #3d7cc9 background, a white USDC coin dropping onto a smartphone, smooth animation, 5 seconds". Generate scene by scene and stitch them together. Keep the real app screenshots and the logo as your own overlays so they stay accurate.
