export type Path = "transfer" | "otp" | "app" | "details";
export type Role = "self" | "helper";
export type Lang = "en" | "ms";

export type StepId =
  | "reassure"
  | "call997"
  | "callBank"
  | "killSwitch"
  | "disconnect"
  | "safeDevice"
  | "stopContact"
  | "evidence"
  | "policeReport"
  | "tellBank"
  | "watch"
  | "warnContacts";

/** Minutes after which NSRC's "call within 24 hours" window has passed. */
export const NSRC_WINDOW_MIN = 24 * 60;

/**
 * The ordered list of steps for a situation.
 * Order matters: the first item is what to do right now.
 * `minutesSince` is null when the person skipped the "when" question.
 */
export function buildSteps(path: Path, role: Role, minutesSince: number | null): StepId[] {
  const late = minutesSince !== null && minutesSince > NSRC_WINDOW_MIN;
  let steps: StepId[];

  switch (path) {
    case "transfer":
      steps = late
        ? ["callBank", "policeReport", "call997", "stopContact", "evidence"]
        : ["call997", "callBank", "stopContact", "evidence", "policeReport"];
      break;
    case "otp":
      // The scammer may still be inside the account: lock it first, then report.
      steps = ["killSwitch", "callBank", "call997", "safeDevice", "stopContact", "evidence", "policeReport"];
      break;
    case "app":
      // The phone itself may be compromised: cut it off before using banking anywhere.
      steps = ["disconnect", "callBank", "killSwitch", "call997", "safeDevice", "warnContacts", "evidence"];
      break;
    case "details":
      steps = ["stopContact", "tellBank", "policeReport", "watch", "evidence"];
      break;
  }

  if (role === "helper") steps = ["reassure", ...steps];
  return steps;
}

/** The single most urgent call for a situation, shown as the big button. */
export function primaryCall(path: Path, minutesSince: number | null): "997" | "bank" {
  const late = minutesSince !== null && minutesSince > NSRC_WINDOW_MIN;
  if (path === "transfer" && !late) return "997";
  return "bank";
}

export type Phase = "golden" | "urgent" | "late" | "unknown";

export function phaseFor(minutesSince: number | null): Phase {
  if (minutesSince === null) return "unknown";
  if (minutesSince <= 60) return "golden";
  if (minutesSince <= NSRC_WINDOW_MIN) return "urgent";
  return "late";
}

export function formatElapsed(minutes: number, lang: Lang): string {
  const m = Math.max(0, Math.floor(minutes));
  if (m < 60) return lang === "ms" ? `${m} minit` : `${m} min`;
  const h = Math.floor(m / 60);
  const rest = m % 60;
  if (h < 24) {
    return lang === "ms" ? `${h} jam ${rest} minit` : `${h} h ${rest} min`;
  }
  const d = Math.floor(h / 24);
  return lang === "ms" ? `lebih ${d} hari` : `over ${d} day${d > 1 ? "s" : ""}`;
}
