**Try it:** https://jam-emas.vercel.app (no sign-up). Tap "See a fictional example" for a pre-filled case.
**Code:** https://github.com/ShermaineYap/jam-emas (MIT)  
**Video:** https://youtu.be/7xpPi7UZ1oA

---

## Inspiration

In Malaysia, the National Scam Response Centre (997) took 159,728 calls involving RM250.35 million between January and August 2026, and RM6.67 million (under 3%) went back to victims ([The Vibes, 17 Nov 2026](https://www.thevibes.com/articles/news/129651/less-than-3-of-rm250m-scam-losses-recovered-and-returned-to-victims)). On 25 November the Home Minister told Parliament that the first five minutes after a fraudulent transfer are critical, because the money is passed through mule accounts within the "golden hour" ([The Star](https://www.thestar.com.my/news/nation/2026/11/25/first-five-minutes-critical-in-tracing-scam-victims039-funds-says-saifuddin)).

The hotline exists, and it runs 24 hours. The problem is the person holding the phone. In a 2026 survey of 1,930 Malaysian adults, 48% of people who didn't report a scam weren't sure whom to report to and 35% found reporting too complicated, and 51% of victims turned first to friends and family ([GASA via Malay Mail, 30 Nov 2026](https://www.malaymail.com/news/malaysia/2026/11/30/scammed-again-and-again-over-half-of-malaysian-victims-lose-money-more-than-once-survey-finds/245046)). Most scam tools try to spot a scam before it happens. Almost nothing helps in the minutes after it already has.

## What it does

Jam Emas is a web page for someone who has just been scammed, or for the friend or family member they call first.

1. **Two doors:** "It happened to me" or "I'm helping someone".
2. **One-tap triage:** money transferred / OTP or banking login shared / app installed or link tapped / IC or personal details sent.
3. **A golden-hour clock** from "when did it happen?", with honest messages for under an hour, under 24 hours, and later.
4. **Steps in the right order for that situation.** A fresh transfer starts with 997. A shared OTP starts with locking the account. A malicious app starts with taking the phone offline. Over 24 hours, the bank and a police report come first.
5. **One-tap calls** to 997 and ten bank and e-wallet fraud lines, kept in a call bar at the bottom of the screen.
6. **What to say on the call**, in English or Bahasa Melayu, built from whatever the person knows. Blanks become "not sure", so nothing blocks the call.
7. **An evidence checklist** and a printable one-page summary for the bank or police.
8. **What happens next:** realistic recovery odds, a warning about "recovery" scams, and a "clear everything" button.

## Safety Benefit

**Who:** a Malaysian adult in the first hour after a scam transfer, and the person they turn to.

**The safer outcome, in one example:** Aina (fictional) has just sent RM2,000 to a fake job recruiter on WhatsApp. Without help, she messages the scammer, searches online for a number, and finds a "recovery agent". With Jam Emas, two taps put "Call 997 now" at the top, with her bank's 24/7 fraud line under it. While she's on hold it writes what to say, and it warns her not to reply to the scammer or delete the chat.

**Volunteer test:** a timed role-play with 6–8 volunteers (half with Jam Emas, half with only their phone) is scheduled for 8 Dec 2026. The results will be added here, including any measure where it made no difference.

## Practical Functionality

- The whole flow works end to end on a phone, with no account and no backend.
- **Normal case:** fresh transfer → plan → bank → call script → evidence → printable summary.
- **Confusing case:** a helper who doesn't know when it happened and has none of the details. Steps still appear, and the script says "not sure" instead of blocking.
- **Failure case:** reported more than a day late with a bank that isn't listed. The order changes (bank and police first, 997 still listed), and it says to use the number on the back of the card.
- **Offline:** after the first visit it works with no connection (service worker precache).
- **Checked by:** 17 unit tests and 14 Playwright end-to-end checks on a phone viewport, run against the build. They cover every triage path, helper mode, Malay, the example, clearing, the back button, larger text, keyboard-only use, offline use, and no outside network requests.

## Trust & Responsible Design

- **Nothing leaves the phone.** There's no server, no account, no analytics and no AI model. A test confirms that typing a case sends no request to any other server. Nothing is stored, and "Clear everything" wipes the page.
- **No guessing in a crisis.** Every step is fixed, reviewed text, not generated. Every phone number links to the bank's own page and shows the date it was checked (4 Dec 2026).
- **Honest about odds.** It states that under 3% of reported losses was returned, and never says "you'll get it back" or "you're safe".
- **Doesn't create new risk.** It warns about follow-up "recovery" scams (53% of surveyed victims lost money more than once) and tells people to use only official numbers, never one from the chat.
- **Clear about what it is.** It's a guide, not a report, and not an emergency service. This is stated on the page, along with 999 for danger.
- **Demo uses fictional data only.** All names, accounts and numbers in the example are made up and labelled as such.

**Limitations**
1. It doesn't call or notify anyone; the person still has to make the calls.
2. It can't make recovery likely.
3. Phone numbers can change; it covers ten banks and e-wallets, not all.
4. Reloading clears what you typed (deliberately: nothing is stored).
5. The Malay text was drafted with AI assistance and hasn't been reviewed by a professional translator.

## Clarity & User Experience

- One question per screen, plain language, and the next action always at the top.
- **Bahasa Melayu and English**, switchable at any point; the page language updates for screen readers.
- **Larger text** toggle; Atkinson Hyperlegible Next, a typeface designed for low-vision readers.
- 44 px minimum tap targets, visible focus, focus moves to each new screen's heading, and the phone's back button works.
- **0 axe-core violations** (WCAG 2.0/2.1/2.2 A and AA rules) on every screen tested.
- **Lighthouse (mobile, live site):** accessibility 100, performance 99, best practices 96, SEO 100. The first load is 184 KB and was usable in 1.4 s on a throttled mobile connection.

## How we built it

Next.js 16 static export, React 19 and TypeScript, hosted on Vercel. Content lives in typed data files: hotlines with source URL and check date, and copy in two languages. The step order is a small pure function that is unit-tested. A build script writes a service worker that precaches every file. No backend.

## Challenges we ran into

- **Bank websites disagree with each other.** Several still list 997 as "8am–8pm", but the government site says it has been 24 hours since 2025–26. We used the official 997 page and each bank's own fraud number.
- **Order matters more than content.** The same steps in a different order can cost money. If an OTP was shared, the scammer may still be inside the account, so locking it comes before calling 997.
- **Resisting AI.** A chatbot would have been easier to demo, but in a crisis an invented phone number is dangerous. Fixed, sourced text was the responsible choice.

## Accomplishments that we're proud of

A tool a panicking person can use in under a minute, with every claim traceable to a source and nothing they type leaving the phone.

## What we learned

The gap isn't detection, it's the minutes afterwards. Writing for someone under stress means one question at a time, the action before the explanation, and no blame.

## What's next for Jam Emas

- Review of the Malay text by a native-speaking reviewer, plus Mandarin and Tamil.
- More banks and e-wallets, and a monthly re-check of every number.
- A branch for students who are offered money to "rent" their bank account.
- Offering it to campus counselling and student affairs offices as a link to share.

## Built during the event vs pre-existing

Everything was built during SafeSpace Hacks (4–9 Dec 2026). Nothing pre-existing apart from the open-source libraries listed below.

## Credits

- Built by Shermaine Yap with AI assistance (Claude) for research, code, copy drafting and the demo video's narration (text-to-speech, Piper voice en_US-lessac-high).
- Next.js, React, Vitest, Playwright, axe-core (MPL-2.0), Fontsource / Atkinson Hyperlegible Next (SIL OFL).
- Statistics: The Vibes, The Star, Malay Mail (GASA), MyGOV, Bank Negara Malaysia; hotline numbers from each bank's official website.
