// Every number here was copied from the organisation's own website.
// `checked` is the date a person last confirmed it. Update both when re-checking.

export type Hotline = {
  id: string;
  name: string;
  number: string; // as dialled, digits and + only
  display: string; // as shown to people
  hours: { en: string; ms: string };
  note?: { en: string; ms: string };
  source: string;
  checked: string; // ISO date
};

export const NSRC: Hotline = {
  id: "nsrc",
  name: "NSRC (National Scam Response Centre)",
  number: "997",
  display: "997",
  hours: { en: "24 hours, every day", ms: "24 jam, setiap hari" },
  source: "https://www.malaysia.gov.my/en/topics/hotline-nsrc-997",
  checked: "2026-12-04",
};

export const EMERGENCY = { number: "999", display: "999" };

export const BANKS: Hotline[] = [
  {
    id: "maybank",
    name: "Maybank",
    number: "+60358914744",
    display: "03-5891 4744",
    hours: { en: "24/7 fraud hotline", ms: "Talian penipuan 24/7" },
    note: {
      en: "Kill Switch: MAE app → More → Kill Switch",
      ms: "Kill Switch: aplikasi MAE → More → Kill Switch",
    },
    source:
      "https://www.maybank2u.com.my/maybank2u/malaysia/en/personal/services/digital_banking/kill-switch.page",
    checked: "2026-12-04",
  },
  {
    id: "cimb",
    name: "CIMB",
    number: "+60362047788",
    display: "03-6204 7788",
    hours: { en: "24 hours", ms: "24 jam" },
    source: "https://www.cimb.com.my/en/personal/help-support/contact-us.html",
    checked: "2026-12-04",
  },
  {
    id: "publicbank",
    name: "Public Bank",
    number: "+60321773555",
    display: "03-2177 3555",
    hours: { en: "Cyber Fraud Security, 24/7", ms: "Keselamatan Penipuan Siber, 24/7" },
    source: "https://www.pbebank.com/en/digital-banking/pbe-online-banking/report-fraud/",
    checked: "2026-12-04",
  },
  {
    id: "rhb",
    name: "RHB",
    number: "+60392068118",
    display: "03-9206 8118",
    hours: { en: "24/7", ms: "24/7" },
    source: "https://www.rhbgroup.com/-/media/Files/others/highlights/announcements/H20260902-3.pdf",
    checked: "2026-12-04",
  },
  {
    id: "hlb",
    name: "Hong Leong Bank",
    number: "+60376268899",
    display: "03-7626 8899",
    hours: { en: "24 hours (lost card / scam reporting)", ms: "24 jam (kad hilang / laporan scam)" },
    source: "https://www.hlb.com.my/en/personal-banking/help-support/contact-us.html",
    checked: "2026-12-04",
  },
  {
    id: "ambank",
    name: "AmBank",
    number: "+60321788888",
    display: "03-2178 8888",
    hours: {
      en: "Scam reports 24/7 (general enquiries 9am–9pm)",
      ms: "Laporan scam 24/7 (pertanyaan am 9pg–9mlm)",
    },
    source:
      "https://www.ambank.com.my/announcements/2026/revision-to-ambank-contact-centre-operating-hours",
    checked: "2026-12-04",
  },
  {
    id: "bankislam",
    name: "Bank Islam",
    number: "+60326900900",
    display: "03-2690 0900",
    hours: { en: "Fraud hotline 24/7", ms: "Talian penipuan 24/7" },
    source: "https://www.bankislam.com/what-to-do-if-you-are-a-victim/",
    checked: "2026-12-04",
  },
  {
    id: "bsn",
    name: "BSN",
    number: "+60326131900",
    display: "03-2613 1900",
    hours: {
      en: "Staff 8am–10pm; after 10pm an automated line takes fraud reports",
      ms: "Kakitangan 8pg–10mlm; selepas 10mlm talian automatik menerima laporan penipuan",
    },
    source: "https://bsn.com.my/page/contact-centre-operating-hours",
    checked: "2026-12-04",
  },
  {
    id: "uob",
    name: "UOB Malaysia",
    number: "+60326128100",
    display: "03-2612 8100",
    hours: { en: "24×7 fraud/scam hotline", ms: "Talian penipuan/scam 24×7" },
    source: "https://www.uob.com.my/default/fraud-scam-prevention-tips.page",
    checked: "2026-12-04",
  },
  {
    id: "tng",
    name: "Touch 'n Go eWallet",
    number: "+60350223888",
    display: "03-5022 3888, then press 4",
    hours: { en: "Press 4 for Fraud", ms: "Tekan 4 untuk Penipuan" },
    source: "https://h5-web.tngdigital.com.my/policies/safetyandsecuritymeasures",
    checked: "2026-12-04",
  },
];

export function findBank(id: string | undefined): Hotline | undefined {
  return BANKS.find((b) => b.id === id);
}
