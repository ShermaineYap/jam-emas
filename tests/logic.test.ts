import { describe, expect, it } from "vitest";
import { buildSteps, formatElapsed, phaseFor, primaryCall } from "../src/lib/steps";
import { EMPTY_FIELDS, EXAMPLE_FIELDS, buildCallScript, readiness } from "../src/lib/script";
import { BANKS, NSRC } from "../src/content/hotlines";
import { STEPS } from "../src/content/copy";

describe("buildSteps", () => {
  it("puts 997 first for a fresh transfer", () => {
    expect(buildSteps("transfer", "self", 5)[0]).toBe("call997");
  });

  it("puts 997 first when the time is unknown", () => {
    expect(buildSteps("transfer", "self", null)[0]).toBe("call997");
  });

  it("puts the bank first and keeps 997 when a transfer is over 24 hours old", () => {
    const s = buildSteps("transfer", "self", 25 * 60);
    expect(s[0]).toBe("callBank");
    expect(s).toContain("call997");
    expect(s).toContain("policeReport");
  });

  it("locks the account before anything else when an OTP was shared", () => {
    expect(buildSteps("otp", "self", 3)[0]).toBe("killSwitch");
  });

  it("disconnects the phone first when an app was installed", () => {
    const s = buildSteps("app", "self", 3);
    expect(s[0]).toBe("disconnect");
    expect(s).toContain("warnContacts");
  });

  it("starts helper mode with reassurance, then the same steps", () => {
    const self = buildSteps("transfer", "self", 5);
    const helper = buildSteps("transfer", "helper", 5);
    expect(helper[0]).toBe("reassure");
    expect(helper.slice(1)).toEqual(self);
  });

  it("never repeats a step and every step has text in both languages", () => {
    for (const path of ["transfer", "otp", "app", "details"] as const) {
      for (const role of ["self", "helper"] as const) {
        for (const min of [null, 0, 90, 3000]) {
          const s = buildSteps(path, role, min);
          expect(new Set(s).size).toBe(s.length);
          for (const id of s) {
            expect(STEPS[id].title.en.length).toBeGreaterThan(0);
            expect(STEPS[id].title.ms.length).toBeGreaterThan(0);
            expect(STEPS[id].body.ms.length).toBeGreaterThan(0);
          }
        }
      }
    }
  });
});

describe("primaryCall and phase", () => {
  it("chooses 997 for a fresh transfer and the bank otherwise", () => {
    expect(primaryCall("transfer", 10)).toBe("997");
    expect(primaryCall("transfer", 30 * 60)).toBe("bank");
    expect(primaryCall("otp", 1)).toBe("bank");
  });

  it("maps minutes to phases at the boundaries", () => {
    expect(phaseFor(null)).toBe("unknown");
    expect(phaseFor(0)).toBe("golden");
    expect(phaseFor(60)).toBe("golden");
    expect(phaseFor(61)).toBe("urgent");
    expect(phaseFor(24 * 60)).toBe("urgent");
    expect(phaseFor(24 * 60 + 1)).toBe("late");
  });

  it("formats elapsed time in both languages", () => {
    expect(formatElapsed(12.7, "en")).toBe("12 min");
    expect(formatElapsed(75, "ms")).toBe("1 jam 15 minit");
    expect(formatElapsed(3000, "en")).toBe("over 2 days");
    expect(formatElapsed(-5, "en")).toBe("0 min");
  });
});

describe("call script", () => {
  it("says 'not sure' for blanks instead of blocking", () => {
    const lines = buildCallScript("transfer", EMPTY_FIELDS, "en");
    expect(lines.join(" ")).toContain("[not sure]");
    expect(buildCallScript("transfer", EMPTY_FIELDS, "ms").join(" ")).toContain("[tidak pasti]");
  });

  it("includes the recipient account for a transfer", () => {
    const text = buildCallScript("transfer", EXAMPLE_FIELDS, "en").join(" ");
    expect(text).toContain("0000 1111 2222");
    expect(text).toContain("RM2,000");
  });

  it("names the victim when a helper calls", () => {
    const first = buildCallScript("transfer", EXAMPLE_FIELDS, "en", true)[0];
    expect(first).toContain("Aina");
  });

  it("counts readiness", () => {
    expect(readiness("transfer", EMPTY_FIELDS)).toEqual({ have: 0, of: 6 });
    expect(readiness("transfer", EXAMPLE_FIELDS)).toEqual({ have: 6, of: 6 });
  });
});

describe("hotline data", () => {
  it("has a source URL and check date for every number", () => {
    for (const h of [NSRC, ...BANKS]) {
      expect(h.source).toMatch(/^https:\/\//);
      expect(h.checked).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(h.number).toMatch(/^\+?\d+$/);
    }
  });

  it("uses unique ids", () => {
    expect(new Set(BANKS.map((b) => b.id)).size).toBe(BANKS.length);
  });

  it("keeps 997 as the NSRC number", () => {
    expect(NSRC.number).toBe("997");
  });
});
