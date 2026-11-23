"use client";

import { FormEvent, useEffect, useRef, useState } from "react";

const processes = ["מכירות ומעקב אחרי לידים", "מלאי ותפעול", "כספים וגבייה", "הנהלת חשבונות", "ניהול לקוחות ו־CRM", "שירות וקליטת לקוח", "תהליך אחר"];
const budgets = ["עד 30,000 ₪", "30,000–80,000 ₪", "מעל 80,000 ₪", "עוד לא החלטנו"];
const initial = { name: "", phone: "", email: "", message: "", build: "", budget: "" };
type Answers = typeof initial;
type FieldKey = "name" | "phone" | "email";

function validPhone(value: string) {
  const bare = value.replace(/[()\s-]/g, "").replace(/^00/, "+");
  const local = bare.replace(/^\+972/, "0");
  if (local.startsWith("0")) return /^0(?:[23489]\d{7}|[57]\d{8})$/.test(local);
  return /^\+[1-9]\d{6,14}$/.test(bare);
}

function leadPayload(data: Answers, id: string, complete: boolean) {
  // The existing lead workflow accepts the original field aliases and uses
  // submissionId to associate a partial record with its completed answers.
  const pairs = {
    "שם מלא": data.name, "טלפון": data.phone, "אימייל": data.email,
    "ספרו על העסק / התהליך": data.message, "מה האתגר המרכזי שתרצו לפתור בעסק?": data.build,
    "מה טווח התקציב המשוער לפרויקט?": data.budget,
  };
  const search = new URLSearchParams(window.location.search);
  const campaign = Object.fromEntries(["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"].filter(k => search.has(k)).map(k => [k, search.get(k)]));
  return {
    ...data, ...pairs, ...campaign, stage: "", timing: "", goal: "",
    source: "business.dply.co", submissionId: id, completedStep: complete ? 2 : 1,
    totalSteps: 2, isComplete: complete, submittedAt: new Date().toISOString(),
    summary: Object.entries(pairs).filter(([, value]) => value).map(([label, value]) => `${label}: ${value}`).join("\n"),
  };
}

function Options({ title, choices, value, onChange, name }: {
  title: string; choices: string[]; value: string; onChange: (value: string) => void; name: string;
}) {
  return <fieldset className="option-field"><legend>{title}</legend><div>
    {choices.map(choice => <label key={choice}><input type="radio" required name={name} value={choice} checked={value === choice} onChange={() => onChange(choice)} /><span>{choice}</span></label>)}
  </div></fieldset>;
}

export default function ContactSection() {
  const [data, setData] = useState<Answers>(initial);
  const [step, setStep] = useState(1);
  const [errors, setErrors] = useState<Partial<Record<FieldKey, string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "error" | "success">("idle");
  const committed = useRef<Answers>(initial);
  const submission = useRef("");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const partial = useRef<Promise<void> | null>(null);
  const submitting = useRef(false);
  const formTitle = useRef<HTMLHeadingElement>(null);

  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  function edit(key: keyof Answers, value: string) {
    setData(previous => ({ ...previous, [key]: value }));
    if (key === "name" || key === "phone" || key === "email") setErrors(previous => ({ ...previous, [key]: undefined }));
  }
  function cancelTimer() {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
  }
  function focusStep() {
    requestAnimationFrame(() => formTitle.current?.focus({ preventScroll: true }));
  }
  async function send(answers: Answers, complete: boolean) {
    const response = await fetch("/api/form-submit", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify(leadPayload(answers, submission.current, complete)),
    });
    if (!response.ok) throw new Error("Submission failed");
  }
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;
    if (step === 1) {
      const invalid: Partial<Record<FieldKey, string>> = {};
      if (!data.name.trim()) invalid.name = "איך לפנות אליכם?";
      if (!validPhone(data.phone)) invalid.phone = "בדקו שהמספר כולל קידומת ואת כל הספרות.";
      if (data.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) invalid.email = "בדקו את כתובת האימייל.";
      setErrors(invalid);
      const first = Object.keys(invalid)[0];
      if (first) { document.getElementById(`lead-${first}`)?.focus(); return; }
      if (!submission.current) submission.current = crypto.randomUUID();
      committed.current = { ...data, name: data.name.trim(), phone: data.phone.trim(), email: data.email.trim() };
      cancelTimer();
      // Keep the original 45s partial capture after the explicit contact step.
      if (!partial.current) timer.current = setTimeout(() => {
        partial.current = send(committed.current, false).catch(() => undefined);
      }, 45000);
      setStep(2);
      focusStep();
      return;
    }
    if (!data.build || !data.budget) return;
    submitting.current = true;
    setStatus("sending");
    cancelTimer();
    try {
      await partial.current;
      await send({ ...committed.current, build: data.build, budget: data.budget, message: data.build === "תהליך אחר" ? data.message.trim() : "" }, true);
      setStatus("success");
      focusStep();
    } catch { setStatus("error"); }
    finally { submitting.current = false; }
  }
  const fields: { key: FieldKey; label: string; type: string; auto: string }[] = [
    { key: "name", label: "שם מלא", type: "text", auto: "name" },
    { key: "phone", label: "טלפון", type: "tel", auto: "tel" },
    { key: "email", label: "אימייל (רשות)", type: "email", auto: "email" },
  ];
  return (
    <section id="contact" className="relative overflow-hidden bg-white pb-16 pt-4 lg:pb-28">
      <div className="mx-auto flex max-w-[1200px] flex-col items-center gap-10 px-6 lg:flex-row lg:justify-center">
        <div data-reveal className="lead-box w-full min-w-0 max-w-[760px] rounded-[28px] bg-white p-6 shadow-[0_30px_80px_-30px_rgba(13,38,76,0.25)] ring-1 ring-[#eef2f8] sm:p-8 lg:p-12">
          {status === "success" ? <div role="status" className="step-in"><h3 ref={formTitle} tabIndex={-1}>הפרטים שלכם אצלנו.</h3><p>תודה שפניתם. נחזור אליכם לתאם שיחה על התהליך שבחרתם.</p></div> :
          <form key={step} className="step-in" onSubmit={submit} noValidate={step === 1}>
            <div className="step-title"><h3 ref={formTitle} tabIndex={-1}>{step === 1 ? "בואו נמצא איפה אפשר לחסוך זמן" : "איזה תהליך מעכב את הצוות?"}</h3><span>שלב {step} מתוך 2</span></div>
            {step === 1 && <p className="step-intro">בשיחת המיפוי נעבור על תהליך אחד מהיום־יום שלכם, נזהה איפה הוא נתקע ונבחר יחד מה לשנות קודם.</p>}
            {step === 1 ? <div className="contact-fields">
              {fields.map(({ key,label,type,auto }) => <div key={key}><label htmlFor={`lead-${key}`}>{label}</label>
                <input id={`lead-${key}`} name={key} type={type} autoComplete={auto} required={key !== "email"} value={data[key]} onChange={e => edit(key,e.target.value)} dir={key === "name" ? "rtl" : "ltr"} aria-invalid={!!errors[key]} aria-describedby={errors[key] ? `error-${key}` : undefined} />
                {errors[key] && <small id={`error-${key}`} role="alert">{errors[key]}</small>}
              </div>)}
            </div> : <>
              <Options name="process" title="איזה תהליך תרצו למפות?" choices={processes} value={data.build} onChange={v => edit("build",v)} />
              {data.build === "תהליך אחר" && <label className="other-process">מהו התהליך? (רשות)<input maxLength={500} value={data.message} onChange={e => edit("message",e.target.value)} /></label>}
              <Options name="budget" title="יש תקציב משוער?" choices={budgets} value={data.budget} onChange={v => edit("budget",v)} />
            </>}
            {status === "error" && <p role="alert" className="form-error">השליחה לא הצליחה. הפרטים שמורים כאן ואפשר לנסות שוב.</p>}
            <div className="lead-actions">{step === 2 && <button type="button" disabled={status === "sending"} onClick={() => {cancelTimer(); setStep(1); setStatus("idle"); focusStep();}}>חזרה</button>}
              <button type="submit" className="business-cta" disabled={status === "sending"}>{step === 1 ? "שמירת פרטים והמשך" : status === "sending" ? "שולחים…" : "שליחת בקשה לשיחת מיפוי"} <span aria-hidden="true">←</span></button>
            </div>
            {step === 1 && <p className="contact-note">בשמירת הפרטים נוכל לחזור אליכם גם אם תעצרו בשלב הבא. <a href="#inquiry-privacy">איך נשתמש בפרטים?</a></p>}
          </form>}
          <div className="inquiry-privacy" id="inquiry-privacy" tabIndex={-1}><strong>פרטיות הפנייה</strong><p>השארת הפרטים היא לבחירתכם. בשמירתם הם מועברים לצוות דיפלוי לצורך טיפול בפנייה ותיאום השיחה. לבירור או לבקשת עדכון אפשר לפנות אלינו <a href="tel:+972522436278">בטלפון</a>.</p></div>
        </div>
        <div data-reveal className="hidden w-[40%] max-w-[560px] shrink-0 lg:-ml-12 lg:block">
          <img src="/assets/contact/hand.png" alt="" loading="lazy" className="w-full" />
        </div>
      </div>
    </section>
  );
}
