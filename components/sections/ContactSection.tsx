"use client";

import { Fragment, useEffect, useRef, useState } from "react";

/* ------------------------------------------------------------ step config */

type Choice = {
  key: "build" | "stage" | "timing" | "goal" | "budget";
  title: string;
  subtitle?: string;
  options: { v: string; icon?: string }[];
  budget?: boolean;
};

const CHOICES: Choice[] = [
  {
    key: "build",
    title: "מה האתגר המרכזי שתרצו לפתור בעסק?",
    subtitle: "בחרו את התחום שייצר את האימפקט הכי משמעותי עבורכם.",
    options: [
      { v: "אוטומציה של תהליכים ידניים שחוזרים על עצמם", icon: "/assets/form/1.svg" },
      { v: "שילוב AI לשיפור השירות (צ'אטבוטים / מענה חכם)", icon: "/assets/form/2.svg" },
      { v: "מערכת ניהול פנימית (CRM / דשבורד מותאם אישית)", icon: "/assets/form/3.svg" },
      { v: "סנכרון וחיבור בין מערכות קיימות", icon: "/assets/form/4.svg" },
      { v: "לא בטוחים, נשמח לייעוץ ומיפוי צרכים", icon: "/assets/form/5.svg" },
    ],
  },
  {
    key: "stage",
    title: "איך העסק מתנהל היום מבחינה טכנולוגית?",
    options: [
      { v: "הרבה מאוד עבודה ידנית ואקסלים" },
      { v: "משתמשים בהרבה כלים שלא מדברים אחד עם השני" },
      { v: "יש אוטומציות בסיסיות אבל הן לא מספיקות/קורסות" },
      { v: "יש מערכת קיימת שצריך להחליף או לשדרג משמעותית" },
    ],
  },
  {
    key: "timing",
    title: "מתי תרצו להתחיל להטמיע את הפתרון?",
    options: [
      { v: "מיידית (זה עולה לנו בזמן/כסף)" },
      { v: "במהלך החודש הקרוב" },
      { v: "בחודשים הקרובים" },
      { v: "רק בודקים אפשרויות והיתכנות" },
    ],
  },
  {
    key: "goal",
    title: "מה התוצאה שהכי תעזור לעסק עכשיו?",
    options: [
      { v: "לחסוך זמן עבודה יקר של הצוות" },
      { v: "לאפשר לעסק לגדול מבלי לגייס עוד עובדים" },
      { v: "להקטין טעויות אנוש ולשפר סדר וארגון" },
      { v: "לשפר משמעותית את חווית הלקוח והשירות" },
      { v: "לחתוך בהוצאות על תוכנות מיותרות" },
    ],
  },
  {
    key: "budget",
    title: "מה טווח התקציב המשוער לפרויקט?",
    subtitle: "פתרונות טכנולוגיים מתומחרים לפי מורכבות. בחרו את הטווח הריאלי עבור העסק.",
    budget: true,
    options: [
      { v: "10,000-30,000 ש״ח" },
      { v: "30,000-80,000 ש״ח" },
      { v: "80,000 ש״ח ומעלה" },
      { v: "צריכים ייעוץ כדי להבין עלויות" },
    ],
  },
];

const BUDGET_HINTS: Record<string, { tone: string; text: string }> = {
  "10,000-30,000 ש״ח": {
    tone: "bg-[#fdf6e3] text-[#8a6d1f]",
    text: "יכול להתאים לאוטומציה נקודתית או POC שמוכיח ערך לפני הרחבה לשאר הארגון.",
  },
  "30,000-80,000 ש״ח": {
    tone: "bg-[#f4f7fb] text-[#5a6b78]",
    text: "טווח שמתאים לרוב לפרויקט ממוקד — חיבור מערכות, דשבורד ניהולי או אוטומציה של תהליך מרכזי.",
  },
  "80,000 ש״ח ומעלה": {
    tone: "bg-[#eef9f0] text-[#2f7d45]",
    text: "מעולה. מאפשר לבנות תשתית טכנולוגית משמעותית שמחברת את כל הכלים וחוסכת זמן תפעולי.",
  },
  "צריכים ייעוץ כדי להבין עלויות": {
    tone: "bg-[#f4f7fb] text-[#5a6b78]",
    text: "מעולה. בשיחת המיפוי נעבור על התהליכים בעסק ונראה מה ההשקעה הנדרשת ומה ה-ROI הצפוי.",
  },
};

const TOTAL_STEPS = CHOICES.length + 1; // contact + questions

// After step 1 (contact details), wait before sending so users who keep
// filling the form get one webhook with all accumulated answers instead of
// contact-only followed by updates a few seconds later.
const PARTIAL_SEND_DELAY_MS = 45_000;

/* --------------------------------------------------------------- atoms */

function Dot({
  n,
  active,
  current,
}: {
  n: number;
  active: boolean;
  current: boolean;
}) {
  return (
    <span
      className={`flex size-9 shrink-0 items-center justify-center rounded-full text-[18px] font-semibold transition-colors duration-300 ${
        active
          ? "bg-[#0180f5] text-white"
          : "border-2 border-[#e0e6ef] bg-white text-[#9aa6b2]"
      } ${current ? "ring-4 ring-[#cfe2ff]" : ""}`}
    >
      {n}
    </span>
  );
}

function ProgressBar({ current }: { current: number }) {
  // Steps 2…6 only (contact is step 1 and has no progress bar). RTL: lower numbers sit right-most.
  const steps = Array.from({ length: TOTAL_STEPS - 1 }, (_, i) => i + 2);
  return (
    <div className="mb-8 flex items-center gap-1">
      {steps.map((n, i) => (
        <Fragment key={n}>
          <Dot n={n} active={n <= current} current={n === current} />
          {i < steps.length - 1 && (
            <span
              className={`h-[3px] flex-1 rounded-full transition-colors duration-300 ${
                n + 1 <= current ? "bg-[#0180f5]" : "bg-[#e6ecf5]"
              }`}
            />
          )}
        </Fragment>
      ))}
    </div>
  );
}

function Radio({ selected }: { selected: boolean }) {
  return (
    <span
      className={`flex size-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
        selected ? "border-[#0180f5]" : "border-[#cdd6e2]"
      }`}
    >
      {selected && <span className="size-2.5 rounded-full bg-[#0180f5]" />}
    </span>
  );
}

function ChoiceCard({
  label,
  icon,
  selected,
  onClick,
}: {
  label: string;
  icon?: string;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={`flex h-full w-full items-center justify-between gap-3 rounded-xl border px-5 py-4 text-right transition ${
        selected
          ? "border-[#0180f5] bg-[#f3f8ff] ring-1 ring-[#0180f5]"
          : "border-[#e6ecf5] bg-white hover:border-[#c3d6f0]"
      }`}
    >
      <span className="flex min-w-0 items-center gap-3">
        {icon && <img src={icon} alt="" className="size-9 shrink-0" />}
        <span className="text-[19px] text-[#1e232f]">{label}</span>
      </span>
      <Radio selected={selected} />
    </button>
  );
}

/* --------------------------------------------------------------- field */

type Errors = Partial<Record<"name" | "phone" | "email", string>>;

function Field({
  label,
  type = "text",
  required,
  value,
  onChange,
  error,
}: {
  label: string;
  type?: string;
  required?: boolean;
  value: string;
  onChange: (v: string) => void;
  error?: string;
}) {
  return (
    <div className="relative w-full">
      <input
        type={type}
        placeholder={label}
        aria-label={label}
        aria-invalid={!!error}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full rounded-xl border bg-white px-5 py-4 text-right text-[19px] text-[#0e2933] placeholder:text-[#9aa6b2] focus:outline-none focus:ring-2 focus:ring-[#0180f5]/20 ${
          error
            ? "border-[#ff5f57] focus:border-[#ff5f57]"
            : "border-[#e6ecf5] focus:border-[#0180f5]"
        }`}
      />
      {required && !error && (
        <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#ff5f57]">
          *
        </span>
      )}
      {error && (
        <p className="mt-1 text-right text-[18px] text-[#ff5f57]">{error}</p>
      )}
    </div>
  );
}

/* --------------------------------------------------------------- section */

type Data = {
  name: string;
  phone: string;
  email: string;
  message: string;
  build: string;
  stage: string;
  timing: string;
  goal: string;
  budget: string;
};

const EMPTY: Data = {
  name: "",
  phone: "",
  email: "",
  message: "",
  build: "",
  stage: "",
  timing: "",
  goal: "",
  budget: "",
};

const MESSAGE_LABEL = "ספרו על העסק / התהליך";

function buildFormSummary(data: Data) {
  const lines = [
    `שם מלא: ${data.name.trim()}`,
    `טלפון: ${data.phone.trim()}`,
    `אימייל: ${data.email.trim()}`,
  ];

  if (data.message.trim()) {
    lines.push(`${MESSAGE_LABEL}: ${data.message.trim()}`);
  }

  for (const choice of CHOICES) {
    if (data[choice.key]) {
      lines.push(`${choice.title} ${data[choice.key]}`);
    }
  }

  if (data.budget && BUDGET_HINTS[data.budget]) {
    lines.push(`הערת תקציב: ${BUDGET_HINTS[data.budget].text}`);
  }

  return lines.join("\n");
}

function buildPayload(
  data: Data,
  meta: {
    submissionId: string;
    completedStep: number;
    isComplete: boolean;
  },
) {
  const payload: Record<string, string | number | boolean> = {
    source: "business.dply.co",
    submissionId: meta.submissionId,
    completedStep: meta.completedStep,
    totalSteps: TOTAL_STEPS,
    isComplete: meta.isComplete,
    submittedAt: new Date().toISOString(),
    name: data.name.trim(),
    phone: data.phone.trim(),
    email: data.email.trim(),
    message: data.message.trim(),
    "שם מלא": data.name.trim(),
    טלפון: data.phone.trim(),
    אימייל: data.email.trim(),
    [MESSAGE_LABEL]: data.message.trim(),
    summary: buildFormSummary(data),
  };

  for (const choice of CHOICES) {
    payload[choice.key] = data[choice.key];
    payload[choice.title] = data[choice.key];
  }

  if (data.budget && BUDGET_HINTS[data.budget]) {
    payload["הערת תקציב"] = BUDGET_HINTS[data.budget].text;
  }

  return payload;
}

export default function ContactSection() {
  const submissionIdRef = useRef(crypto.randomUUID());
  const pendingSendRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const dataRef = useRef<Data>(EMPTY);
  const [step, setStep] = useState(0); // 0 = contact, 1..N = questions
  const [data, setData] = useState<Data>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<
    "form" | "sending" | "success" | "error"
  >("form");

  const set = (k: keyof Data, v: string) =>
    setData((d) => {
      const next = { ...d, [k]: v };
      dataRef.current = next;
      return next;
    });

  useEffect(() => {
    dataRef.current = data;
  }, [data]);

  useEffect(
    () => () => {
      if (pendingSendRef.current) clearTimeout(pendingSendRef.current);
    },
    [],
  );

  function cancelPendingSend() {
    if (pendingSendRef.current) {
      clearTimeout(pendingSendRef.current);
      pendingSendRef.current = null;
    }
  }

  function getCompletedStep(formData: Data) {
    let completed = 1;
    for (const choice of CHOICES) {
      if (formData[choice.key]) completed += 1;
      else break;
    }
    return completed;
  }

  function schedulePartialSend() {
    cancelPendingSend();
    pendingSendRef.current = setTimeout(() => {
      pendingSendRef.current = null;
      const formData = dataRef.current;
      void sendFormData({
        completedStep: getCompletedStep(formData),
        isComplete: false,
        formData,
      });
    }, PARTIAL_SEND_DELAY_MS);
  }

  function validateContact(): Errors {
    const next: Errors = {};
    if (!data.name.trim()) next.name = "נא להזין שם מלא";
    if (!data.phone.trim()) next.phone = "נא להזין מספר טלפון";
    else if (!/^[\d\s()+-]{7,}$/.test(data.phone.trim()))
      next.phone = "מספר טלפון לא תקין";
    if (!data.email.trim()) next.email = "נא להזין אימייל";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim()))
      next.email = "כתובת אימייל לא תקינה";
    return next;
  }

  async function sendFormData({
    completedStep,
    isComplete,
    blocking = false,
    formData,
  }: {
    completedStep: number;
    isComplete: boolean;
    blocking?: boolean;
    formData?: Data;
  }) {
    const payloadData = formData ?? dataRef.current;
    if (blocking) setStatus("sending");

    try {
      const res = await fetch("/api/form-submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          buildPayload(payloadData, {
            submissionId: submissionIdRef.current,
            completedStep,
            isComplete,
          }),
        ),
      });
      if (!res.ok) throw new Error(`Request failed: ${res.status}`);
      if (isComplete) setStatus("success");
    } catch {
      if (blocking) setStatus("error");
    }
  }

  async function next() {
    if (step === 0) {
      const found = validateContact();
      setErrors(found);
      if (Object.keys(found).length > 0) return;
      dataRef.current = data;
      setStep(1);
      schedulePartialSend();
      return;
    }
    const cfg = CHOICES[step - 1];
    if (!data[cfg.key]) return;
    if (step === TOTAL_STEPS - 1) {
      cancelPendingSend();
      await sendFormData({
        completedStep: TOTAL_STEPS,
        isComplete: true,
        blocking: true,
        formData: dataRef.current,
      });
      return;
    }
    cancelPendingSend();
    setStep((s) => s + 1);
    schedulePartialSend();
  }

  function reset() {
    cancelPendingSend();
    submissionIdRef.current = crypto.randomUUID();
    setStep(0);
    setData(EMPTY);
    setErrors({});
    setStatus("form");
  }

  const isLast = step === TOTAL_STEPS - 1;
  const cfg = step > 0 ? CHOICES[step - 1] : null;
  const selected = cfg ? data[cfg.key] : "";
  const canAdvance = step === 0 || !!selected;

  // Each step's content is rendered for the given index. All steps are kept in
  // the DOM (overlapped in one grid cell) so the card height stays fixed at the
  // tallest step regardless of which one is active.
  const renderStep = (s: number) => {
    if (s === 0) {
      return (
        <>
          <div className="mb-8 text-center">
            <h2 className="text-[32px] font-light leading-tight tracking-[-0.6px] text-[#0e2933] lg:text-[44px]">
              לשיחת מיפוי ללא התחייבות
              <br />
              <span className="font-medium">השאר פרטים בטופס</span>
            </h2>
            <p className="mx-auto mt-4 max-w-[620px] text-[18px] leading-7 text-[#6e7f85] lg:text-[20px]">
              נשמע על התהליכים שלכם, נבין איפה העבודה
              <br />
              מסתבכת, ונבדוק איך מערכת מותאמת או אוטומציות
              <br />
              יכולות לחסוך זמן ולהוריד עומס מהעסק/מהצוות.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field
                label="שם מלא"
                required
                value={data.name}
                onChange={(v) => set("name", v)}
                error={errors.name}
              />
              <Field
                label="טלפון"
                type="tel"
                required
                value={data.phone}
                onChange={(v) => set("phone", v)}
                error={errors.phone}
              />
            </div>
            <Field
              label="אימייל"
              type="email"
              required
              value={data.email}
              onChange={(v) => set("email", v)}
              error={errors.email}
            />
            <textarea
              value={data.message}
              onChange={(e) => set("message", e.target.value)}
              placeholder="במשפט אחד, ספרו על העסק או התהליך (אופציונלי)"
              aria-label={MESSAGE_LABEL}
              rows={4}
              className="w-full resize-none rounded-xl border border-[#e6ecf5] bg-white px-5 py-4 text-right text-[19px] text-[#0e2933] placeholder:text-[#9aa6b2] focus:border-[#0180f5] focus:outline-none focus:ring-2 focus:ring-[#0180f5]/20"
            />
          </div>
        </>
      );
    }

    const c = CHOICES[s - 1];
    const sel = data[c.key];
    return (
      <div className="pt-2">
        <div className="mb-6 text-right">
          <h3 className="text-[28px] font-medium leading-tight tracking-[-0.5px] text-[#1e232f] lg:text-[32px]">
            {c.title}
          </h3>
          {c.subtitle && (
            <p className="mt-2 text-[18px] leading-6 text-[#6e7f85]">
              {c.subtitle}
            </p>
          )}
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {c.options.map((o, i) => {
            const lastOdd =
              c.options.length % 2 === 1 && i === c.options.length - 1;
            return (
              <div key={o.v} className={lastOdd ? "sm:col-span-2" : ""}>
                <ChoiceCard
                  label={o.v}
                  icon={o.icon}
                  selected={sel === o.v}
                  onClick={() => set(c.key, o.v)}
                />
              </div>
            );
          })}
        </div>

        {c.budget && sel && BUDGET_HINTS[sel] && (
          <p
            className={`mt-4 rounded-xl px-4 py-3 text-right text-[18px] leading-6 ${BUDGET_HINTS[sel].tone}`}
          >
            {BUDGET_HINTS[sel].text}
          </p>
        )}
      </div>
    );
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-white pb-16 pt-4 lg:pb-28"
    >
      <div className="mx-auto flex max-w-[1200px] flex-col items-center gap-10 px-6 lg:flex-row lg:items-center lg:justify-center">
        {/* form card */}
        <div
          data-reveal
          className="w-full min-w-0 max-w-[760px] rounded-[28px] bg-white p-6 shadow-[0_30px_80px_-30px_rgba(13,38,76,0.25)] ring-1 ring-[#eef2f8] sm:p-8 lg:p-12"
        >
          {status === "success" ? (
            <div key="success" className="step-in text-center">
              <img
                src="/assets/brand/deploy-logo-color.svg"
                alt=""
                className="mx-auto mb-6 h-20 w-auto"
              />
              <h2 className="text-[32px] font-medium leading-tight tracking-[-0.6px] text-[#0e2933] lg:text-[40px]">
                הפרטים התקבלו
                <br />
                ונמצאים בבדיקה.
              </h2>
              <p className="mx-auto mt-4 max-w-[520px] text-[18px] leading-7 text-[#6e7f85]">
                הצוות שלנו עובר עכשיו על הנתונים כדי להבין איפה אפשר לייעל
                תהליכים בעסק. אם נזהה התאמה, ניצור איתך קשר ב-24-48 השעות הקרובות
                לתיאום שיחת מיפוי פערים.
              </p>
              <button
                type="button"
                onClick={reset}
                className="mt-8 w-full rounded-xl bg-gradient-to-t from-[#0180f5] to-[#72aaff] py-4 text-[20px] font-medium text-white shadow-[0_14px_34px_-12px_rgba(1,128,245,0.7)] transition-transform hover:-translate-y-0.5 sm:w-auto sm:px-16"
              >
                סיום ובדיקת התאמה
              </button>
            </div>
          ) : (
            <>
              {step > 0 && <ProgressBar current={step + 1} />}

              {/* All steps share one grid cell; the cell sizes to the tallest
                  step, so the card height never changes between steps. */}
              <div className="grid">
                {Array.from({ length: TOTAL_STEPS }, (_, s) => s).map((s) => (
                  <div
                    key={s}
                    aria-hidden={s !== step}
                    className={`col-start-1 row-start-1 transition-opacity duration-300 ${
                      s === step
                        ? "opacity-100"
                        : "pointer-events-none invisible opacity-0"
                    }`}
                  >
                    {renderStep(s)}
                  </div>
                ))}
              </div>

              {status === "error" && (
                <p
                  role="alert"
                  className="mt-4 text-right text-[18px] text-[#ff5f57]"
                >
                  אירעה שגיאה בשליחה. נסו שוב או פנו אלינו ישירות.
                </p>
              )}

              {/* navigation — RTL: back sits on the right, next on the left */}
              <div className="mt-8 flex items-center gap-3">
                {step > 0 && (
                  <button
                    type="button"
                    onClick={() => setStep((s) => s - 1)}
                    disabled={status === "sending"}
                    className="flex items-center gap-1 rounded-xl border border-[#e6ecf5] bg-white px-6 py-4 text-[19px] font-medium text-[#5a6b78] transition hover:border-[#c3d6f0] disabled:opacity-60 lg:px-8"
                  >
                    <span aria-hidden>‹</span>
                    חזרה
                  </button>
                )}

                <button
                  type="button"
                  onClick={next}
                  disabled={!canAdvance || status === "sending"}
                  className="flex-1 rounded-xl bg-gradient-to-t from-[#0180f5] to-[#72aaff] py-4 text-center text-[20px] font-medium text-white shadow-[0_14px_34px_-12px_rgba(1,128,245,0.7)] transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60 lg:text-[22px]"
                >
                  {step === 0
                    ? "לשיחת מיפוי פערים לעסק שלך"
                    : isLast
                      ? status === "sending"
                        ? "שולח..."
                        : "סיום ובדיקת התאמה"
                      : "לשלב הבא"}
                </button>
              </div>
            </>
          )}
        </div>

        {/* decorative hand holding app icon — left side, bleeds off the edge */}
        <div data-reveal className="hidden w-[560px] shrink-0 lg:-ml-12 lg:block">
          <img src="/assets/contact/hand.png" alt="" className="w-full" />
        </div>
      </div>
    </section>
  );
}
