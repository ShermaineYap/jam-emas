import type { Lang, Path } from "./steps";

export type CaseFields = {
  victimName: string;
  amount: string;
  when: string;
  yourBank: string;
  toBank: string;
  toAccount: string;
  toName: string;
  channel: string;
  scammerContact: string;
  story: string;
};

export const EMPTY_FIELDS: CaseFields = {
  victimName: "",
  amount: "",
  when: "",
  yourBank: "",
  toBank: "",
  toAccount: "",
  toName: "",
  channel: "",
  scammerContact: "",
  story: "",
};

/** Fictional example for the demo. Every value is made up. */
export const EXAMPLE_FIELDS: CaseFields = {
  victimName: "Aina (fictional)",
  amount: "RM2,000",
  when: "Today, 3:42 pm",
  yourBank: "Maybank",
  toBank: "Example Bank",
  toAccount: "0000 1111 2222",
  toName: "SYARIKAT CONTOH ENTERPRISE",
  channel: "WhatsApp",
  scammerContact: "+60 00-000 0000",
  story: "Part-time 'like and review' job. They asked for a RM2,000 'deposit' to unlock my commission.",
};

const WHAT: Record<Path, Record<Lang, string>> = {
  transfer: { en: "I transferred money to a scammer", ms: "Saya telah memindahkan wang kepada scammer" },
  otp: {
    en: "I gave my OTP / TAC or banking login to a scammer",
    ms: "Saya telah memberi OTP / TAC atau maklumat log masuk bank kepada scammer",
  },
  app: {
    en: "I installed an app or tapped a link from a scammer",
    ms: "Saya telah memasang aplikasi atau menekan pautan daripada scammer",
  },
  details: {
    en: "I gave my IC or personal details to a scammer",
    ms: "Saya telah memberi IC atau maklumat peribadi kepada scammer",
  },
};

function v(value: string, lang: Lang): string {
  const t = value.trim();
  return t.length > 0 ? t : lang === "ms" ? "[tidak pasti]" : "[not sure]";
}

/**
 * A short script to read aloud on the phone.
 * Unknown fields become "[not sure]" so the person is never blocked by a blank.
 */
export function buildCallScript(
  path: Path,
  f: CaseFields,
  lang: Lang,
  forSomeoneElse = false,
): string[] {
  const lines: string[] = [];
  if (lang === "ms") {
    lines.push(
      forSomeoneElse
        ? `Saya menelefon bagi pihak ${v(f.victimName, lang)}, yang baru terkena scam.`
        : "Saya mahu melaporkan scam.",
    );
    lines.push(`${WHAT[path].ms}.`);
    if (path === "transfer") {
      lines.push(`Jumlah: ${v(f.amount, lang)}. Masa: ${v(f.when, lang)}.`);
      lines.push(`Dari bank saya: ${v(f.yourBank, lang)}.`);
      lines.push(
        `Ke akaun: ${v(f.toAccount, lang)}, bank ${v(f.toBank, lang)}, atas nama ${v(f.toName, lang)}.`,
      );
    } else {
      lines.push(`Masa: ${v(f.when, lang)}. Bank saya: ${v(f.yourBank, lang)}.`);
    }
    lines.push(`Mereka menghubungi saya melalui ${v(f.channel, lang)}, dari ${v(f.scammerContact, lang)}.`);
    if (f.story.trim()) lines.push(`Apa yang berlaku: ${f.story.trim()}`);
    lines.push("Saya ada resit dan tangkapan skrin. Apakah langkah seterusnya, dan apakah nombor rujukan saya?");
  } else {
    lines.push(
      forSomeoneElse
        ? `I'm calling for ${v(f.victimName, lang)}, who has just been scammed.`
        : "I want to report a scam.",
    );
    lines.push(`${WHAT[path].en}.`);
    if (path === "transfer") {
      lines.push(`Amount: ${v(f.amount, lang)}. Time: ${v(f.when, lang)}.`);
      lines.push(`From my bank: ${v(f.yourBank, lang)}.`);
      lines.push(
        `To account: ${v(f.toAccount, lang)}, at ${v(f.toBank, lang)}, in the name of ${v(f.toName, lang)}.`,
      );
    } else {
      lines.push(`Time: ${v(f.when, lang)}. My bank: ${v(f.yourBank, lang)}.`);
    }
    lines.push(`They contacted me on ${v(f.channel, lang)}, from ${v(f.scammerContact, lang)}.`);
    if (f.story.trim()) lines.push(`What happened: ${f.story.trim()}`);
    lines.push("I have the receipt and screenshots. What happens next, and what is my reference number?");
  }
  return lines;
}

/** How many of the key fields a caller has ready. Used for the "ready to call" meter. */
export function readiness(path: Path, f: CaseFields): { have: number; of: number } {
  const keys: (keyof CaseFields)[] =
    path === "transfer"
      ? ["amount", "when", "yourBank", "toBank", "toAccount", "channel"]
      : ["when", "yourBank", "channel", "scammerContact"];
  const have = keys.filter((k) => f[k].trim().length > 0).length;
  return { have, of: keys.length };
}
