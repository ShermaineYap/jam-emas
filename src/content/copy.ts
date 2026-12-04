import type { Lang, Path, StepId } from "@/lib/steps";

type T = Record<Lang, string>;

export const UI = {
  appName: { en: "Jam Emas", ms: "Jam Emas" },
  tagline: {
    en: "The first hour after a scam, one step at a time.",
    ms: "Satu jam pertama selepas scam, satu langkah demi satu langkah.",
  },
  startQ: { en: "Has someone just been scammed?", ms: "Adakah seseorang baru terkena scam?" },
  startSelf: { en: "It happened to me", ms: "Ia berlaku kepada saya" },
  startHelper: { en: "I'm helping someone", ms: "Saya sedang membantu seseorang" },
  example: { en: "See a fictional example", ms: "Lihat contoh rekaan" },
  exampleBanner: {
    en: "Fictional example. Every name and number here is made up.",
    ms: "Contoh rekaan. Semua nama dan nombor di sini direka.",
  },
  callFirst: {
    en: "If money has just left an account, you can call 997 right now, before anything else.",
    ms: "Jika wang baru keluar dari akaun, anda boleh terus hubungi 997 sekarang, sebelum apa-apa lagi.",
  },
  call997: { en: "Call 997", ms: "Hubungi 997" },
  call997Sub: { en: "National Scam Response Centre, 24 hours", ms: "Pusat Respons Scam Kebangsaan, 24 jam" },
  privacy: {
    en: "Nothing you type here leaves this phone. No account, no tracking.",
    ms: "Apa yang anda taip di sini tidak keluar dari telefon ini. Tiada akaun, tiada penjejakan.",
  },
  notReport: {
    en: "Jam Emas is a guide, not a report. It does not contact anyone for you. In danger? Call 999.",
    ms: "Jam Emas ialah panduan, bukan laporan. Ia tidak menghubungi sesiapa bagi pihak anda. Dalam bahaya? Hubungi 999.",
  },
  triageQSelf: { en: "What happened?", ms: "Apa yang berlaku?" },
  triageQHelper: { en: "What happened to them?", ms: "Apa yang berlaku kepada mereka?" },
  whenQ: { en: "When did it happen?", ms: "Bila ia berlaku?" },
  whenHint: {
    en: "This starts a clock so you can see how much of the first hour is left.",
    ms: "Ini memulakan jam supaya anda nampak berapa banyak masa jam pertama yang tinggal.",
  },
  whenOpts: [
    { min: 0, en: "Just now", ms: "Baru sahaja" },
    { min: 15, en: "About 15 minutes ago", ms: "Kira-kira 15 minit lalu" },
    { min: 60, en: "About an hour ago", ms: "Kira-kira sejam lalu" },
    { min: 6 * 60, en: "Earlier today", ms: "Awal hari ini" },
    { min: 2 * 24 * 60, en: "More than a day ago", ms: "Lebih sehari lalu" },
  ],
  whenSkip: { en: "Not sure, skip", ms: "Tidak pasti, langkau" },
  back: { en: "Back", ms: "Kembali" },
  elapsed: { en: "since it happened", ms: "sejak ia berlaku" },
  phase: {
    golden: {
      en: "Golden hour. The faster the call, the better the chance of stopping the money.",
      ms: "Jam emas. Lebih cepat menelefon, lebih baik peluang menahan wang.",
    },
    urgent: {
      en: "Still act now. 997 asks for calls within 24 hours.",
      ms: "Masih bertindak sekarang. 997 meminta panggilan dalam masa 24 jam.",
    },
    late: {
      en: "It's later than 24 hours. Report it anyway: your bank and the police still need to know.",
      ms: "Sudah lebih 24 jam. Laporkan juga: bank anda dan polis tetap perlu tahu.",
    },
    unknown: {
      en: "Act now. Every minute matters.",
      ms: "Bertindak sekarang. Setiap minit penting.",
    },
  },
  planTitleSelf: { en: "Do these, in this order", ms: "Lakukan ini, mengikut susunan" },
  planTitleHelper: { en: "Help them do these, in this order", ms: "Bantu mereka lakukan ini, mengikut susunan" },
  done: { en: "Done", ms: "Selesai" },
  markDone: { en: "Mark as done", ms: "Tanda selesai" },
  stepsDone: { en: "steps done", ms: "langkah selesai" },
  pickBank: { en: "Which bank or e-wallet?", ms: "Bank atau e-dompet mana?" },
  pickBankNone: { en: "Choose…", ms: "Pilih…" },
  bankOther: {
    en: "Not listed? Call the number on the back of your bank card.",
    ms: "Tiada dalam senarai? Hubungi nombor di belakang kad bank anda.",
  },
  callBank: { en: "Call", ms: "Hubungi" },
  checked: { en: "Number checked on the bank's site", ms: "Nombor disemak di laman bank" },
  openScript: { en: "Write what to say", ms: "Tulis apa yang perlu dikatakan" },
  openEvidence: { en: "Open the evidence checklist", ms: "Buka senarai semak bukti" },
  nextTitle: { en: "What happens next", ms: "Apa yang berlaku seterusnya" },
  openNext: { en: "What happens next (read after the calls)", ms: "Apa seterusnya (baca selepas menelefon)" },
  scriptTitle: { en: "What to say on the call", ms: "Apa yang perlu dikatakan semasa panggilan" },
  scriptIntro: {
    en: "Fill in what you know. Leave the rest blank — the script says “not sure”. You can fill this in while on hold.",
    ms: "Isi apa yang anda tahu. Biarkan selebihnya kosong — skrip akan menyebut “tidak pasti”. Anda boleh mengisinya semasa menunggu.",
  },
  scriptReady: { en: "ready", ms: "sedia" },
  scriptRead: { en: "Read this aloud", ms: "Baca ini dengan kuat" },
  copy: { en: "Copy", ms: "Salin" },
  copied: { en: "Copied", ms: "Disalin" },
  evidenceTitle: { en: "Evidence to keep", ms: "Bukti untuk disimpan" },
  evidenceIntro: {
    en: "The bank and police will ask for these. Don't delete the chat — screenshot it.",
    ms: "Bank dan polis akan meminta ini. Jangan padam perbualan — ambil tangkapan skrin.",
  },
  timeline: { en: "Timeline (what happened, in order)", ms: "Garis masa (apa yang berlaku, mengikut urutan)" },
  timelineHint: {
    en: "e.g. 2:10pm got a WhatsApp job offer; 3:40pm transferred RM2,000; 3:55pm they stopped replying",
    ms: "cth. 2:10ptg terima tawaran kerja WhatsApp; 3:40ptg pindah RM2,000; 3:55ptg mereka berhenti membalas",
  },
  print: { en: "Print or save as PDF", ms: "Cetak atau simpan sebagai PDF" },
  printNote: {
    en: "Makes a one-page summary for your bank or police report. It's created on this phone only.",
    ms: "Menghasilkan ringkasan satu halaman untuk bank atau laporan polis. Ia dibuat di telefon ini sahaja.",
  },
  clear: { en: "Clear everything", ms: "Padam semua" },
  clearConfirm: {
    en: "Clear everything you typed on this page?",
    ms: "Padam semua yang anda taip di halaman ini?",
  },
  largeText: { en: "Larger text", ms: "Teks lebih besar" },
  language: { en: "Bahasa Melayu", ms: "English" },
  sources: { en: "Sources & limits", ms: "Sumber & had" },
  home: { en: "Start again", ms: "Mula semula" },
  printedOn: { en: "Prepared with Jam Emas on", ms: "Disediakan dengan Jam Emas pada" },
  summary: { en: "Scam incident summary", ms: "Ringkasan insiden scam" },
  offlineReady: { en: "Works offline once opened", ms: "Berfungsi luar talian selepas dibuka" },
} satisfies Record<string, unknown>;

export const PATHS: { id: Path; icon: string; en: string; ms: string; enSub: string; msSub: string }[] = [
  {
    id: "transfer",
    icon: "RM",
    en: "Money was transferred",
    ms: "Wang telah dipindahkan",
    enSub: "Online transfer, DuitNow, e-wallet",
    msSub: "Pindahan dalam talian, DuitNow, e-dompet",
  },
  {
    id: "otp",
    icon: "OTP",
    en: "An OTP, TAC or banking login was shared",
    ms: "OTP, TAC atau log masuk bank telah dikongsi",
    enSub: "The scammer may still get into the account",
    msSub: "Scammer mungkin masih boleh masuk ke akaun",
  },
  {
    id: "app",
    icon: "APK",
    en: "An app was installed or a link tapped",
    ms: "Aplikasi dipasang atau pautan ditekan",
    enSub: "e.g. a 'wedding invitation' or 'parcel' file",
    msSub: "cth. fail 'jemputan kahwin' atau 'bungkusan'",
  },
  {
    id: "details",
    icon: "IC",
    en: "An IC copy or personal details were sent",
    ms: "Salinan IC atau maklumat peribadi telah dihantar",
    enSub: "No money moved yet",
    msSub: "Belum ada wang yang berpindah",
  },
];

type StepText = { title: T; helperTitle?: T; body: T };

export const STEPS: Record<StepId, StepText> = {
  reassure: {
    title: { en: "Start with this", ms: "Mulakan dengan ini" },
    body: {
      en: "Say: “This isn't your fault. These people do this for a living. Let's act fast together.” Blame slows people down, and the next steps need them.",
      ms: "Katakan: “Ini bukan salah awak. Mereka buat kerja ini setiap hari. Jom kita bertindak cepat bersama.” Menyalahkan melambatkan tindakan, dan langkah seterusnya memerlukan mereka.",
    },
  },
  call997: {
    title: { en: "Call 997 now", ms: "Hubungi 997 sekarang" },
    helperTitle: { en: "Call 997 together, on speaker", ms: "Hubungi 997 bersama, guna pembesar suara" },
    body: {
      en: "997 is the National Scam Response Centre. They can ask banks to block the money while it is still moving. A 997 call is treated as a police report. Ask for your reference number.",
      ms: "997 ialah Pusat Respons Scam Kebangsaan. Mereka boleh meminta bank menyekat wang semasa ia masih bergerak. Panggilan 997 dikira sebagai laporan polis. Minta nombor rujukan anda.",
    },
  },
  callBank: {
    title: { en: "Call your bank's fraud line", ms: "Hubungi talian penipuan bank anda" },
    helperTitle: { en: "Get their bank's fraud line on the phone", ms: "Hubungi talian penipuan bank mereka" },
    body: {
      en: "Tell them it's a scam and ask them to secure the account. Use only the official number below — never a number the scammer gave you.",
      ms: "Beritahu mereka ia scam dan minta mereka melindungi akaun. Guna nombor rasmi di bawah sahaja — jangan nombor yang diberi oleh scammer.",
    },
  },
  killSwitch: {
    title: { en: "Lock the account (Kill Switch)", ms: "Kunci akaun (Kill Switch)" },
    helperTitle: { en: "Help them lock the account (Kill Switch)", ms: "Bantu mereka kunci akaun (Kill Switch)" },
    body: {
      en: "Most Malaysian banks have a Kill Switch in their app or website that freezes online banking and cards straight away. If you can't find it in a minute, call the bank instead — they can do it for you.",
      ms: "Kebanyakan bank di Malaysia ada Kill Switch dalam aplikasi atau laman web yang membekukan perbankan dalam talian dan kad serta-merta. Jika tidak jumpa dalam seminit, hubungi bank — mereka boleh lakukannya.",
    },
  },
  disconnect: {
    title: { en: "Cut the phone off the internet", ms: "Putuskan telefon daripada internet" },
    helperTitle: { en: "Get them to cut the phone off the internet", ms: "Minta mereka putuskan telefon daripada internet" },
    body: {
      en: "Turn on airplane mode, or switch off Wi-Fi and mobile data. Don't open any banking app on this phone. Use a different phone for the calls below.",
      ms: "Hidupkan mod kapal terbang, atau matikan Wi-Fi dan data mudah alih. Jangan buka aplikasi bank pada telefon ini. Guna telefon lain untuk panggilan di bawah.",
    },
  },
  safeDevice: {
    title: { en: "Change passwords from a safe device", ms: "Tukar kata laluan dari peranti selamat" },
    body: {
      en: "From a different phone or computer, change your banking and email passwords. Ask your bank or a trusted technician whether the phone needs to be reset before you use banking on it again.",
      ms: "Dari telefon atau komputer lain, tukar kata laluan bank dan e-mel. Tanya bank atau juruteknik yang dipercayai sama ada telefon perlu ditetapkan semula sebelum digunakan untuk perbankan lagi.",
    },
  },
  stopContact: {
    title: { en: "Stop replying — but don't delete anything", ms: "Berhenti membalas — tetapi jangan padam apa-apa" },
    body: {
      en: "Don't tell the scammer you're reporting them, and don't send more money, even if they promise a refund or threaten you. Keep the chat: it's evidence.",
      ms: "Jangan beritahu scammer anda sedang melaporkan mereka, dan jangan hantar wang lagi walaupun mereka janji bayaran balik atau mengugut. Simpan perbualan: ia bukti.",
    },
  },
  evidence: {
    title: { en: "Collect the evidence", ms: "Kumpul bukti" },
    body: {
      en: "Receipt, the account the money went to, the scammer's number or username, and screenshots. The checklist builds a one-page summary.",
      ms: "Resit, akaun penerima wang, nombor atau nama pengguna scammer, dan tangkapan skrin. Senarai semak menghasilkan ringkasan satu halaman.",
    },
  },
  policeReport: {
    title: { en: "Get a police report", ms: "Dapatkan laporan polis" },
    body: {
      en: "Your bank may ask for a copy. If you called 997, ask whether your call already counts and how to get a copy. Otherwise go to the nearest police station, with your evidence summary.",
      ms: "Bank mungkin meminta salinan. Jika anda menghubungi 997, tanya sama ada panggilan itu sudah dikira dan cara mendapatkan salinan. Jika tidak, pergi ke balai polis terdekat bersama ringkasan bukti.",
    },
  },
  tellBank: {
    title: { en: "Tell your bank", ms: "Beritahu bank anda" },
    body: {
      en: "Ask them to watch the account and warn you about new log-ins, new devices or new accounts opened with your details.",
      ms: "Minta mereka memantau akaun dan memberi amaran tentang log masuk baharu, peranti baharu atau akaun baharu yang dibuka menggunakan maklumat anda.",
    },
  },
  watch: {
    title: { en: "Watch for misuse over the next weeks", ms: "Awasi penyalahgunaan dalam beberapa minggu" },
    body: {
      en: "Look out for loans, phone lines or accounts you didn't open. You can check what's in your name with Bank Negara's free eCCRIS credit report.",
      ms: "Awasi pinjaman, talian telefon atau akaun yang anda tidak buka. Anda boleh semak apa yang didaftarkan atas nama anda melalui laporan kredit eCCRIS percuma Bank Negara.",
    },
  },
  warnContacts: {
    title: { en: "Warn your contacts", ms: "Beri amaran kepada kenalan" },
    body: {
      en: "If your WhatsApp or messages were taken over, scammers may ask your friends for money in your name. Tell them from another phone: “If I ask you for money, call me first.”",
      ms: "Jika WhatsApp atau mesej anda diambil alih, scammer mungkin meminta wang daripada rakan atas nama anda. Beritahu mereka dari telefon lain: “Kalau saya minta duit, telefon saya dulu.”",
    },
  },
};

export const EVIDENCE_ITEMS: { id: string; en: string; ms: string }[] = [
  { id: "receipt", en: "Transfer receipt or bank SMS", ms: "Resit pindahan atau SMS bank" },
  { id: "account", en: "Account number and bank the money went to", ms: "Nombor akaun dan bank penerima wang" },
  { id: "contact", en: "Scammer's phone number, username or profile link", ms: "Nombor telefon, nama pengguna atau pautan profil scammer" },
  { id: "chat", en: "Screenshots of the whole chat (don't crop the dates)", ms: "Tangkapan skrin keseluruhan perbualan (jangan potong tarikh)" },
  { id: "ad", en: "The ad, post or link that started it", ms: "Iklan, hantaran atau pautan yang memulakannya" },
  { id: "ref", en: "Reference numbers from 997, your bank or the police", ms: "Nombor rujukan daripada 997, bank atau polis" },
];

export const FIELD_LABELS: Record<string, T> = {
  victimName: { en: "Their name", ms: "Nama mereka" },
  amount: { en: "Amount", ms: "Jumlah" },
  when: { en: "Date and time", ms: "Tarikh dan masa" },
  yourBank: { en: "Your bank or e-wallet", ms: "Bank atau e-dompet anda" },
  toBank: { en: "Bank the money went to", ms: "Bank penerima" },
  toAccount: { en: "Account number it went to", ms: "Nombor akaun penerima" },
  toName: { en: "Name on that account", ms: "Nama pada akaun itu" },
  channel: { en: "How they contacted you", ms: "Cara mereka menghubungi anda" },
  scammerContact: { en: "Their phone number or username", ms: "Nombor telefon atau nama pengguna mereka" },
  story: { en: "In one sentence, what happened", ms: "Dalam satu ayat, apa yang berlaku" },
};

export const NEXT = {
  odds: {
    en: "Be ready for the money not to come back. From January to August 2026, under 3% of the losses reported to NSRC was returned to victims. Calling fast still gives you the best chance, and stops further loss.",
    ms: "Bersedia jika wang tidak kembali. Dari Januari hingga Ogos 2026, kurang daripada 3% kerugian yang dilaporkan kepada NSRC dipulangkan kepada mangsa. Menelefon dengan cepat tetap memberi peluang terbaik, dan menghalang kerugian lanjut.",
  },
  recovery: {
    en: "Watch for a second scam. Anyone who offers to get your money back for a fee — a “lawyer”, “agent” or “officer” — is a scammer. Over half of Malaysian victims surveyed in 2026 lost money more than once.",
    ms: "Awas scam kedua. Sesiapa yang menawarkan untuk mendapatkan semula wang anda dengan bayaran — “peguam”, “ejen” atau “pegawai” — ialah scammer. Lebih separuh mangsa di Malaysia yang ditinjau pada 2026 kehilangan wang lebih daripada sekali.",
  },
  talk: {
    en: "Tell someone you trust. Feeling ashamed is common — a quarter of people who didn't report a scam said shame was the reason. It happens to careful, clever people.",
    ms: "Beritahu seseorang yang anda percayai. Rasa malu adalah biasa — satu perempat orang yang tidak melaporkan scam menyebut malu sebagai sebabnya. Ia berlaku kepada orang yang berhati-hati dan bijak.",
  },
  semak: {
    en: "Later, you can check accounts and numbers on PDRM's Semak Mule portal before paying anyone. A “no record” result does not mean safe.",
    ms: "Kemudian, anda boleh menyemak akaun dan nombor di portal Semak Mule PDRM sebelum membayar sesiapa. Keputusan “tiada rekod” tidak bermaksud selamat.",
  },
};

export const SOURCES: { label: string; url: string }[] = [
  { label: "997 is 24 hours; call within 24 hours of discovering the scam — MyGOV", url: "https://www.malaysia.gov.my/en/topics/hotline-nsrc-997" },
  { label: "Under 3% of RM250.35m reported to NSRC returned, Jan–Aug 2026 — The Vibes, 17 Nov 2026", url: "https://www.thevibes.com/articles/news/129651/less-than-3-of-rm250m-scam-losses-recovered-and-returned-to-victims" },
  { label: "First five minutes critical; the “golden hour” — The Star, 25 Nov 2026", url: "https://www.thestar.com.my/news/nation/2026/11/25/first-five-minutes-critical-in-tracing-scam-victims039-funds-says-saifuddin" },
  { label: "GASA State of Scams in Malaysia 2026 (repeat victims, reasons for not reporting) — Malay Mail, 30 Nov 2026", url: "https://www.malaymail.com/news/malaysia/2026/11/30/scammed-again-and-again-over-half-of-malaysian-victims-lose-money-more-than-once-survey-finds/245046" },
  { label: "997 calls treated as police reports from Sept 2025 — RinggitPlus", url: "https://ringgitplus.com/en/blog/personal-finance-news/997-scam-hotline-to-operate-24-hours-calls-treated-as-police-reports-from-sept.html" },
  { label: "What to do if scammed (call bank or 997, lodge police report) — Bank Negara Malaysia", url: "https://www.bnm.gov.my/faqs/scams" },
  { label: "Contact your bank even if it's late — Hong Leong Bank", url: "https://www.hlb.com.my/en/business-banking/connect-biz/report-a-scam-fraud.html" },
  { label: "Semak Mule portal — PDRM", url: "https://semakmule.rmp.gov.my/" },
];

export const LIMITS: T[] = [
  {
    en: "It is a guide, not a report. It does not call, message or notify anyone. You still have to make the calls.",
    ms: "Ia panduan, bukan laporan. Ia tidak menelefon, menghantar mesej atau memberitahu sesiapa. Anda masih perlu membuat panggilan.",
  },
  {
    en: "It can't make recovery likely. Most scam money in Malaysia is not recovered.",
    ms: "Ia tidak boleh menjadikan pemulihan wang lebih mungkin. Kebanyakan wang scam di Malaysia tidak dapat diperoleh semula.",
  },
  {
    en: "Phone numbers can change. Each was checked on the bank's own website on 4 Dec 2026. If a number fails, use the one on the back of your card.",
    ms: "Nombor telefon boleh berubah. Setiap satu disemak di laman web bank pada 4 Dis 2026. Jika nombor gagal, guna nombor di belakang kad anda.",
  },
  {
    en: "It covers ten banks and e-wallets, not all of them, and the steps are general — your bank's advice comes first.",
    ms: "Ia meliputi sepuluh bank dan e-dompet, bukan semuanya, dan langkahnya umum — nasihat bank anda didahulukan.",
  },
  {
    en: "Nothing is saved. If you close or reload the page, what you typed is gone — print or save the summary first.",
    ms: "Tiada apa yang disimpan. Jika anda menutup atau memuat semula halaman, apa yang ditaip akan hilang — cetak atau simpan ringkasan dahulu.",
  },
  {
    en: "The Malay text was drafted with AI assistance and has not been reviewed by a professional translator.",
    ms: "Teks Bahasa Melayu dirangka dengan bantuan AI dan belum disemak oleh penterjemah profesional.",
  },
];
