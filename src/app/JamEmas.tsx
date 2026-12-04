"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { BANKS, NSRC, findBank } from "@/content/hotlines";
import {
  EVIDENCE_ITEMS,
  FIELD_LABELS,
  LIMITS,
  NEXT,
  PATHS,
  SOURCES,
  STEPS,
  UI,
} from "@/content/copy";
import {
  buildSteps,
  formatElapsed,
  phaseFor,
  primaryCall,
  type Lang,
  type Path,
  type Role,
  type StepId,
} from "@/lib/steps";
import {
  EMPTY_FIELDS,
  EXAMPLE_FIELDS,
  buildCallScript,
  readiness,
  type CaseFields,
} from "@/lib/script";

type Screen = "start" | "triage" | "when" | "plan" | "script" | "evidence" | "next" | "sources";

export function JamEmas() {
  const [lang, setLang] = useState<Lang>("en");
  const [large, setLarge] = useState(false);
  const [screen, setScreenRaw] = useState<Screen>("start");
  const [role, setRole] = useState<Role>("self");
  const [path, setPath] = useState<Path>("transfer");
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [now, setNow] = useState(() => Date.now());
  const [done, setDone] = useState<Set<StepId>>(new Set());
  const [bankId, setBankId] = useState<string>("");
  const [fields, setFields] = useState<CaseFields>(EMPTY_FIELDS);
  const [evidence, setEvidence] = useState<Set<string>>(new Set());
  const [timeline, setTimeline] = useState("");
  const [example, setExample] = useState(false);

  const t = useCallback((s: Record<Lang, string>) => s[lang], [lang]);

  // Screen changes go into browser history (as #hash) so the phone's back button works.
  const setScreen = useCallback((s: Screen) => {
    setScreenRaw(s);
    try {
      const url = s === "start" ? window.location.pathname : `#${s}`;
      window.history.pushState(null, "", url);
    } catch {
      /* history unavailable: in-app navigation still works */
    }
  }, []);

  useEffect(() => {
    const valid: Screen[] = ["start", "triage", "when", "plan", "script", "evidence", "next", "sources"];
    const fromHash = () => {
      const h = window.location.hash.replace("#", "") as Screen;
      setScreenRaw(valid.includes(h) ? h : "start");
    };
    // A reload loses everything typed, so always begin at the start screen.
    if (window.location.hash) window.history.replaceState(null, "", window.location.pathname);
    window.addEventListener("popstate", fromHash);
    window.addEventListener("hashchange", fromHash);
    return () => {
      window.removeEventListener("popstate", fromHash);
      window.removeEventListener("hashchange", fromHash);
    };
  }, []);

  // Move focus to the new heading on every screen change, for screen readers and keyboards.
  const headingRef = useRef<HTMLHeadingElement>(null);
  const firstRender = useRef(true);
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    headingRef.current?.focus();
    window.scrollTo({ top: 0 });
  }, [screen]);

  useEffect(() => {
    document.documentElement.lang = lang === "ms" ? "ms" : "en";
  }, [lang]);

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 10_000);
    return () => window.clearInterval(id);
  }, []);

  const minutesSince = startedAt === null ? null : (now - startedAt) / 60000;
  const steps = useMemo(() => buildSteps(path, role, minutesSince), [path, role, minutesSince]);
  const bank = findBank(bankId);
  const first = primaryCall(path, minutesSince);
  // The bank picked on the plan fills "your bank" in the script unless the person typed one.
  const caseFields: CaseFields = fields.yourBank.trim() || !bank ? fields : { ...fields, yourBank: bank.name };

  function chooseRole(r: Role) {
    setRole(r);
    setExample(false);
    setScreen("triage");
  }

  function chooseWhen(minAgo: number | null) {
    setStartedAt(minAgo === null ? null : Date.now() - minAgo * 60000);
    setNow(Date.now());
    setScreen("plan");
  }

  function loadExample() {
    setRole("self");
    setPath("transfer");
    setStartedAt(Date.now() - 12 * 60000);
    setNow(Date.now());
    setBankId("maybank");
    setFields(EXAMPLE_FIELDS);
    setTimeline(
      lang === "ms"
        ? "2:10ptg terima tawaran kerja 'like dan review' di WhatsApp; 3:40ptg pindah RM2,000 sebagai 'deposit'; 3:55ptg mereka berhenti membalas."
        : "2:10pm got a 'like and review' job offer on WhatsApp; 3:40pm transferred RM2,000 as a 'deposit'; 3:55pm they stopped replying.",
    );
    setDone(new Set());
    setEvidence(new Set(["receipt", "account"]));
    setExample(true);
    setScreen("plan");
  }

  function clearAll() {
    setFields(EMPTY_FIELDS);
    setTimeline("");
    setEvidence(new Set());
    setDone(new Set());
    setBankId("");
    setStartedAt(null);
    setExample(false);
    setScreen("start");
  }

  function toggleDone(id: StepId) {
    setDone((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  const showCallBar = screen === "plan" || screen === "script" || screen === "evidence";

  return (
    <div className={`app${large ? " large" : ""}${showCallBar ? " has-callbar" : ""}`}>
      <a className="skip" href="#main">
        {lang === "ms" ? "Langkau ke kandungan" : "Skip to content"}
      </a>
      <header className="top no-print">
        <button className="wordmark" onClick={() => setScreen("start")}>
          <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22">
            <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeOpacity=".25" strokeWidth="3" />
            <path d="M12 3 a9 9 0 0 1 9 9" fill="none" stroke="var(--emas)" strokeWidth="3" strokeLinecap="round" />
          </svg>
          <span>{t(UI.appName)}</span>
          <span className="sr-only">, {t(UI.home)}</span>
        </button>
        <div className="toggles">
          <button
            className="toggle"
            onClick={() => setLang(lang === "en" ? "ms" : "en")}
            lang={lang === "en" ? "ms" : "en"}
          >
            {t(UI.language)}
          </button>
          <button className="toggle" aria-pressed={large} onClick={() => setLarge(!large)}>
            <span aria-hidden="true">Aa</span>
            <span className="sr-only">{t(UI.largeText)}</span>
          </button>
        </div>
      </header>

      {example && screen !== "start" && (
        <p className="example-banner no-print" role="note">
          {t(UI.exampleBanner)}
        </p>
      )}

      <main id="main" className="no-print">
        {screen === "start" && (
          <section className="start">
            <h1 ref={headingRef} tabIndex={-1}>
              {t(UI.startQ)}
            </h1>
            <p className="lede">{t(UI.tagline)}</p>
            <div className="choices">
              <button className="choice primary" onClick={() => chooseRole("self")}>
                {t(UI.startSelf)}
              </button>
              <button className="choice" onClick={() => chooseRole("helper")}>
                {t(UI.startHelper)}
              </button>
            </div>
            <div className="callnow">
              <p>{t(UI.callFirst)}</p>
              <a className="call-997" href={`tel:${NSRC.number}`}>
                <span className="big">{t(UI.call997)}</span>
                <span className="sub">{t(UI.call997Sub)}</span>
              </a>
            </div>
            <p className="quiet">{t(UI.privacy)}</p>
            <p className="links">
              <button className="link" onClick={loadExample}>
                {t(UI.example)}
              </button>
              <button className="link" onClick={() => setScreen("sources")}>
                {t(UI.sources)}
              </button>
            </p>
          </section>
        )}

        {screen === "triage" && (
          <section>
            <BackButton onClick={() => setScreen("start")} label={t(UI.back)} />
            <h1 ref={headingRef} tabIndex={-1}>
              {role === "helper" ? t(UI.triageQHelper) : t(UI.triageQSelf)}
            </h1>
            <ul className="paths" role="list">
              {PATHS.map((p) => (
                <li key={p.id}>
                  <button
                    className="path"
                    onClick={() => {
                      setPath(p.id);
                      setScreen("when");
                    }}
                  >
                    <span className="badge" aria-hidden="true">
                      {p.icon}
                    </span>
                    <span>
                      <span className="path-title">{lang === "ms" ? p.ms : p.en}</span>
                      <span className="path-sub">{lang === "ms" ? p.msSub : p.enSub}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        )}

        {screen === "when" && (
          <section>
            <BackButton onClick={() => setScreen("triage")} label={t(UI.back)} />
            <h1 ref={headingRef} tabIndex={-1}>
              {t(UI.whenQ)}
            </h1>
            <p className="lede">{t(UI.whenHint)}</p>
            <ul className="when" role="list">
              {UI.whenOpts.map((o) => (
                <li key={o.min}>
                  <button className="choice" onClick={() => chooseWhen(o.min)}>
                    {lang === "ms" ? o.ms : o.en}
                  </button>
                </li>
              ))}
            </ul>
            <button className="link" onClick={() => chooseWhen(null)}>
              {t(UI.whenSkip)}
            </button>
          </section>
        )}

        {screen === "plan" && (
          <section>
            <Clock minutes={minutesSince} lang={lang} />
            <h1 ref={headingRef} tabIndex={-1} className="plan-title">
              {role === "helper" ? t(UI.planTitleHelper) : t(UI.planTitleSelf)}
            </h1>
            <p className="progress" aria-live="polite">
              {done.size} / {steps.length} {t(UI.stepsDone)}
            </p>
            <ol className="steps">
              {steps.map((id, i) => {
                const s = STEPS[id];
                const isDone = done.has(id);
                const title = role === "helper" && s.helperTitle ? s.helperTitle : s.title;
                return (
                  <li key={id} className={`step${isDone ? " done" : ""}`} data-step={id}>
                    <span className="num" aria-hidden="true">
                      {isDone ? "✓" : i + 1}
                    </span>
                    <div className="step-body">
                      <h2>{t(title)}</h2>
                      <p>{t(s.body)}</p>

                      {id === "call997" && (
                        <a className="call-997 inline" href={`tel:${NSRC.number}`}>
                          <span className="big">{t(UI.call997)}</span>
                          <span className="sub">{t(UI.call997Sub)}</span>
                        </a>
                      )}

                      {(id === "callBank" || id === "tellBank") && (
                        <BankPicker lang={lang} bankId={bankId} setBankId={setBankId} />
                      )}

                      {id === "killSwitch" && bank?.note && <p className="hint">{t(bank.note)}</p>}

                      {(id === "call997" || id === "callBank") && (
                        <button className="secondary" onClick={() => setScreen("script")}>
                          {t(UI.openScript)}
                        </button>
                      )}

                      {id === "evidence" && (
                        <button className="secondary" onClick={() => setScreen("evidence")}>
                          {t(UI.openEvidence)}
                        </button>
                      )}

                      <label className="check">
                        <input type="checkbox" checked={isDone} onChange={() => toggleDone(id)} />
                        <span>{t(UI.markDone)}</span>
                      </label>
                    </div>
                  </li>
                );
              })}
            </ol>
            <button className="secondary wide" onClick={() => setScreen("next")}>
              {t(UI.openNext)}
            </button>
            <ClearButton lang={lang} onClear={clearAll} />
            <p className="quiet">{t(UI.notReport)}</p>
          </section>
        )}

        {screen === "script" && (
          <ScriptScreen
            lang={lang}
            path={path}
            role={role}
            fields={caseFields}
            setFields={setFields}
            onBack={() => setScreen("plan")}
            onEvidence={() => setScreen("evidence")}
            headingRef={headingRef}
          />
        )}

        {screen === "evidence" && (
          <section>
            <BackButton onClick={() => setScreen("plan")} label={t(UI.back)} />
            <h1 ref={headingRef} tabIndex={-1}>
              {t(UI.evidenceTitle)}
            </h1>
            <p className="lede">{t(UI.evidenceIntro)}</p>
            <fieldset className="evidence">
              <legend className="sr-only">{t(UI.evidenceTitle)}</legend>
              {EVIDENCE_ITEMS.map((e) => (
                <label className="check big" key={e.id}>
                  <input
                    type="checkbox"
                    checked={evidence.has(e.id)}
                    onChange={() =>
                      setEvidence((prev) => {
                        const next = new Set(prev);
                        if (next.has(e.id)) next.delete(e.id);
                        else next.add(e.id);
                        return next;
                      })
                    }
                  />
                  <span>{lang === "ms" ? e.ms : e.en}</span>
                </label>
              ))}
            </fieldset>
            <label className="field">
              <span>{t(UI.timeline)}</span>
              <textarea
                rows={5}
                value={timeline}
                placeholder={t(UI.timelineHint)}
                onChange={(e) => setTimeline(e.target.value)}
              />
            </label>
            <button className="primary-btn wide" onClick={() => window.print()}>
              {t(UI.print)}
            </button>
            <p className="quiet">{t(UI.printNote)}</p>
            <button className="secondary wide" onClick={() => setScreen("script")}>
              {t(UI.openScript)}
            </button>
          </section>
        )}

        {screen === "next" && (
          <section>
            <BackButton onClick={() => setScreen("plan")} label={t(UI.back)} />
            <h1 ref={headingRef} tabIndex={-1}>
              {t(UI.nextTitle)}
            </h1>
            <div className="prose">
              <p>{t(NEXT.odds)}</p>
              <p className="warn">{t(NEXT.recovery)}</p>
              <p>{t(NEXT.talk)}</p>
              <p>
                {t(NEXT.semak)}{" "}
                <a href="https://semakmule.rmp.gov.my/" target="_blank" rel="noreferrer">
                  semakmule.rmp.gov.my
                </a>
              </p>
            </div>
            <ClearButton lang={lang} onClear={clearAll} />
          </section>
        )}

        {screen === "sources" && (
          <section>
            <BackButton onClick={() => setScreen("start")} label={t(UI.back)} />
            <h1 ref={headingRef} tabIndex={-1}>
              {t(UI.sources)}
            </h1>
            <h2>{lang === "ms" ? "Apa yang Jam Emas tidak boleh lakukan" : "What Jam Emas can't do"}</h2>
            <ul className="prose-list">
              {LIMITS.map((l, i) => (
                <li key={i}>{t(l)}</li>
              ))}
            </ul>
            <h2>{lang === "ms" ? "Nombor telefon dan sumbernya" : "Phone numbers and where they come from"}</h2>
            <ul className="prose-list">
              {[NSRC, ...BANKS].map((h) => (
                <li key={h.id}>
                  <strong>{h.name}</strong>: {h.display} ({t(h.hours)}).{" "}
                  <a href={h.source} target="_blank" rel="noreferrer">
                    {lang === "ms" ? "Sumber" : "Source"}
                  </a>
                  , {lang === "ms" ? "disemak" : "checked"} {h.checked}
                </li>
              ))}
            </ul>
            <h2>{lang === "ms" ? "Fakta dan nasihat" : "Facts and advice"}</h2>
            <ul className="prose-list">
              {SOURCES.map((s) => (
                <li key={s.url}>
                  <a href={s.url} target="_blank" rel="noreferrer">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
            <p className="quiet">{t(UI.privacy)}</p>
          </section>
        )}
      </main>

      {showCallBar && (
        <nav className="callbar no-print" aria-label={lang === "ms" ? "Panggilan pantas" : "Quick calls"}>
          {first === "bank" && bank && <BankCall bank={bank} lang={lang} />}
          <a className="call-997 bar" href={`tel:${NSRC.number}`}>
            <span className="big">{t(UI.call997)}</span>
          </a>
          {first === "997" && bank && <BankCall bank={bank} lang={lang} />}
        </nav>
      )}

      <PrintSummary
        lang={lang}
        path={path}
        role={role}
        fields={caseFields}
        evidence={evidence}
        timeline={timeline}
        example={example}
      />
    </div>
  );
}

function BackButton({ onClick, label }: { onClick: () => void; label: string }) {
  return (
    <button className="back" onClick={onClick}>
      <span aria-hidden="true">‹ </span>
      {label}
    </button>
  );
}

function Clock({ minutes, lang }: { minutes: number | null; lang: Lang }) {
  const phase = phaseFor(minutes);
  const r = 44;
  const c = 2 * Math.PI * r;
  const left = minutes === null ? 1 : Math.max(0, 1 - minutes / 60);
  return (
    <div className={`clock phase-${phase}`}>
      <svg viewBox="0 0 100 100" width="104" height="104" aria-hidden="true">
        <circle cx="50" cy="50" r={r} className="ring-bg" />
        <circle
          cx="50"
          cy="50"
          r={r}
          className="ring"
          strokeDasharray={`${c * left} ${c}`}
          transform="rotate(-90 50 50)"
        />
      </svg>
      <div className="clock-text">
        {minutes !== null && (
          <p className="elapsed">
            <strong>{formatElapsed(minutes, lang)}</strong> {UI.elapsed[lang]}
          </p>
        )}
        <p className="phase">{UI.phase[phase][lang]}</p>
      </div>
    </div>
  );
}

function BankPicker({
  lang,
  bankId,
  setBankId,
}: {
  lang: Lang;
  bankId: string;
  setBankId: (id: string) => void;
}) {
  const bank = findBank(bankId);
  return (
    <div className="bank">
      <label className="field">
        <span>{UI.pickBank[lang]}</span>
        <select value={bankId} onChange={(e) => setBankId(e.target.value)}>
          <option value="">{UI.pickBankNone[lang]}</option>
          {BANKS.map((b) => (
            <option key={b.id} value={b.id}>
              {b.name}
            </option>
          ))}
        </select>
      </label>
      {bank ? (
        <div className="bank-card">
          <a className="call-bank" href={`tel:${bank.number}`}>
            {UI.callBank[lang]} {bank.name}: {bank.display}
          </a>
          <p className="hint">
            {bank.hours[lang]}.{" "}
            <a href={bank.source} target="_blank" rel="noreferrer">
              {UI.checked[lang]}
            </a>{" "}
            ({bank.checked}).
          </p>
        </div>
      ) : (
        <p className="hint">{UI.bankOther[lang]}</p>
      )}
    </div>
  );
}

function BankCall({ bank, lang }: { bank: { number: string; name: string }; lang: Lang }) {
  return (
    <a className="call-bank bar" href={`tel:${bank.number}`}>
      {UI.callBank[lang]} {bank.name}
    </a>
  );
}

function ClearButton({ lang, onClear }: { lang: Lang; onClear: () => void }) {
  const [confirming, setConfirming] = useState(false);
  if (!confirming)
    return (
      <button className="link danger" onClick={() => setConfirming(true)}>
        {UI.clear[lang]}
      </button>
    );
  return (
    <div className="confirm" role="group" aria-label={UI.clearConfirm[lang]}>
      <p>{UI.clearConfirm[lang]}</p>
      <button className="danger-btn" onClick={onClear}>
        {lang === "ms" ? "Ya, padam" : "Yes, clear"}
      </button>
      <button className="secondary" onClick={() => setConfirming(false)}>
        {lang === "ms" ? "Batal" : "Cancel"}
      </button>
    </div>
  );
}

function ScriptScreen({
  lang,
  path,
  role,
  fields,
  setFields,
  onBack,
  onEvidence,
  headingRef,
}: {
  lang: Lang;
  path: Path;
  role: Role;
  fields: CaseFields;
  setFields: (f: CaseFields) => void;
  onBack: () => void;
  onEvidence: () => void;
  headingRef: React.RefObject<HTMLHeadingElement | null>;
}) {
  const [copied, setCopied] = useState(false);
  const lines = buildCallScript(path, fields, lang, role === "helper");
  const ready = readiness(path, fields);
  const keys: (keyof CaseFields)[] = [
    ...(role === "helper" ? (["victimName"] as const) : []),
    ...(path === "transfer"
      ? (["amount", "when", "yourBank", "toBank", "toAccount", "toName"] as const)
      : (["when", "yourBank"] as const)),
    "channel",
    "scammerContact",
    "story",
  ];

  async function copy() {
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section>
      <BackButton onClick={onBack} label={UI.back[lang]} />
      <h1 ref={headingRef} tabIndex={-1}>
        {UI.scriptTitle[lang]}
      </h1>
      <p className="lede">{UI.scriptIntro[lang]}</p>

      <div className="script" aria-live="polite">
        <p className="script-head">
          {UI.scriptRead[lang]}{" "}
          <span className="meter">
            {ready.have}/{ready.of} {UI.scriptReady[lang]}
          </span>
        </p>
        {lines.map((l, i) => (
          <p key={i}>{l}</p>
        ))}
        <button className="secondary" onClick={copy}>
          {copied ? UI.copied[lang] : UI.copy[lang]}
        </button>
      </div>

      <div className="fields">
        {keys.map((k) => (
          <label className="field" key={k}>
            <span>{FIELD_LABELS[k][lang]}</span>
            {k === "story" ? (
              <textarea
                rows={3}
                value={fields[k]}
                onChange={(e) => setFields({ ...fields, [k]: e.target.value })}
              />
            ) : (
              <input
                type="text"
                inputMode={k === "toAccount" || k === "amount" ? "text" : undefined}
                autoComplete="off"
                value={fields[k]}
                onChange={(e) => setFields({ ...fields, [k]: e.target.value })}
              />
            )}
          </label>
        ))}
      </div>
      <button className="secondary wide" onClick={onEvidence}>
        {UI.openEvidence[lang]}
      </button>
    </section>
  );
}

function PrintSummary({
  lang,
  path,
  role,
  fields,
  evidence,
  timeline,
  example,
}: {
  lang: Lang;
  path: Path;
  role: Role;
  fields: CaseFields;
  evidence: Set<string>;
  timeline: string;
  example: boolean;
}) {
  const lines = buildCallScript(path, fields, lang, role === "helper");
  const date = new Date().toLocaleString(lang === "ms" ? "ms-MY" : "en-MY");
  return (
    <div className="print-only" aria-hidden="true">
      <p className="print-title">{UI.summary[lang]}</p>
      {example && <p>{UI.exampleBanner[lang]}</p>}
      <p>
        {UI.printedOn[lang]} {date}
      </p>
      <table>
        <tbody>
          {(Object.keys(FIELD_LABELS) as (keyof CaseFields)[])
            .filter((k) => fields[k].trim())
            .map((k) => (
              <tr key={k}>
                <th>{FIELD_LABELS[k][lang]}</th>
                <td>{fields[k]}</td>
              </tr>
            ))}
        </tbody>
      </table>
      {timeline.trim() && (
        <>
          <h2>{UI.timeline[lang]}</h2>
          <p className="pre">{timeline}</p>
        </>
      )}
      <h2>{UI.evidenceTitle[lang]}</h2>
      <ul>
        {EVIDENCE_ITEMS.map((e) => (
          <li key={e.id}>
            {evidence.has(e.id) ? "☑" : "☐"} {lang === "ms" ? e.ms : e.en}
          </li>
        ))}
      </ul>
      <h2>{UI.scriptTitle[lang]}</h2>
      {lines.map((l, i) => (
        <p key={i}>{l}</p>
      ))}
      <p className="small">{UI.notReport[lang]}</p>
    </div>
  );
}
