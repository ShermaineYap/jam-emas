# Jam Emas (Golden Hour)

**The first hour after a scam, one step at a time.**

Jam Emas is a free web app for people in Malaysia who have just been scammed, and for the friend or family member they turn to first. It shows the next steps in the right order, puts 997 and the right bank fraud line one tap away, writes what to say on the call, and builds a one-page evidence summary for the bank or police.

Nothing you type leaves your phone. There is no account, no server, no tracking and no AI model. It works offline after the first visit.

**Live:** https://jam-emas.vercel.app · **Demo video:** [docs/jam-emas-demo.mp4](docs/jam-emas-demo.mp4)

Built for [SafeSpace Hacks](https://safespace-hacks.devpost.com/) (Oct–Dec 2026).

## Why

- Jan–Aug 2026: 159,728 calls to the National Scam Response Centre involved RM250.35 million; RM6.67 million (under 3%) was returned to victims. ([The Vibes, 17 Nov 2026](https://www.thevibes.com/articles/news/129651/less-than-3-of-rm250m-scam-losses-recovered-and-returned-to-victims))
- The Home Minister told Parliament the first five minutes after a fraudulent transfer are critical. ([The Star, 25 Nov 2026](https://www.thestar.com.my/news/nation/2026/11/25/first-five-minutes-critical-in-tracing-scam-victims039-funds-says-saifuddin))
- Of Malaysians who didn't report a scam, 48% weren't sure whom to report to and 35% found reporting too complicated; 51% of victims turned first to friends and family. (GASA *State of Scams in Malaysia 2026*, via [Malay Mail, 30 Nov 2026](https://www.malaymail.com/news/malaysia/2026/11/30/scammed-again-and-again-over-half-of-malaysian-victims-lose-money-more-than-once-survey-finds/245046))

## What it does

1. **Two doors:** "It happened to me" or "I'm helping someone".
2. **Triage in one tap:** money transferred / OTP or login shared / app installed or link tapped / IC or personal details sent.
3. **A golden-hour clock** from "when did it happen?", with honest messages for under an hour, under 24 hours, and later.
4. **Ordered steps** that change with the situation (e.g. lock the account first if an OTP was shared; take the phone offline first if a malicious app was installed; bank first if it's over 24 hours).
5. **One-tap calls** to 997 and ten bank and e-wallet fraud lines. Every number links to the bank's own page and shows the date it was checked.
6. **A call script** in English or Bahasa Melayu, built from whatever the person knows. Blanks become "not sure" so nobody is blocked.
7. **An evidence checklist and printable summary** for the bank or police.
8. **What happens next:** realistic recovery odds, a warning about "recovery" scams, and a "clear everything" button.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm test           # unit tests (vitest)
npm run build      # static export to out/, plus an offline service worker
python3 -I tests/e2e.py http://localhost:4173   # after serving out/ on port 4173; needs Python Playwright
```

## How it's built

- Next.js 16 static export, TypeScript, React 19. No API routes and no backend.
- All content is in `src/content/` (hotlines with sources, copy in English and Malay). The step order is in `src/lib/steps.ts`; the call script in `src/lib/script.ts`.
- `scripts/precache.mjs` writes a service worker that precaches every built file for offline use.
- Font: Atkinson Hyperlegible Next (Braille Institute), designed for low-vision readers, self-hosted.

## Testing

- 17 unit tests on step ordering, phases, the call script and the hotline data.
- Lighthouse (mobile, live): accessibility 100, performance 99, best practices 96, SEO 100.
- 14 end-to-end checks in Playwright on a phone viewport: a normal case, a confusing case, a failure case, every triage path, helper mode, Malay, the example, clearing, the back button, larger text, keyboard-only use, offline use, no outside network requests, and axe-core WCAG 2.2 AA checks on every screen.

## Limitations

- It's a guide, not a report. It doesn't call or notify anyone; you still make the calls.
- It can't make recovery likely. Most scam money in Malaysia is not recovered.
- Phone numbers can change. Each was checked on the bank's own site on 4 Dec 2026.
- It covers ten banks and e-wallets, not all; the steps are general and your bank's advice comes first.
- Nothing is saved: reloading clears what you typed. Print or save the summary first.
- The Malay text was drafted with AI assistance and has not been reviewed by a professional translator.
- It is a prototype and not a replacement for 997, the police or emergency services (999).

## Credits

- Built during SafeSpace Hacks by Shermaine Yap, with AI assistance (Claude) for research, code and copy drafting.
- Font: [Atkinson Hyperlegible Next](https://www.brailleinstitute.org/freefont/) via Fontsource (SIL Open Font License).
- Testing: Playwright, axe-core (MPL-2.0), Vitest.
- Hotline numbers: each bank's official website (links in `src/content/hotlines.ts` and in the app's "Sources & limits" page).

## Licence

MIT
