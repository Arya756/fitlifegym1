import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { useBooking } from "@/lib/booking-context";
import { GYM, PLANS, PT, inr, perDay, type Plan } from "@/lib/data";

type Freq = "1-2" | "3-4" | "5+";
type Wants = "floor" | "classes" | "coach";
type Horizon = "month" | "season" | "year";

const FREQ: { id: Freq; label: string }[] = [
  { id: "1-2", label: "1–2 days a week" },
  { id: "3-4", label: "3–4 days" },
  { id: "5+", label: "Most days" },
];
const WANTS: { id: Wants; label: string }[] = [
  { id: "floor", label: "Just the gym floor" },
  { id: "classes", label: "Classes too" },
  { id: "coach", label: "A coach beside me" },
];
const HORIZON: { id: Horizon; label: string }[] = [
  { id: "month", label: "Let me try it" },
  { id: "season", label: "This season" },
  { id: "year", label: "This year" },
];

function recommend(freq: Freq, wants: Wants, horizon: Horizon): { plan: Plan; why: string; pt: boolean } {
  const by = (id: string) => PLANS.find((p) => p.id === id)!;
  const pt = wants === "coach";
  if (horizon === "month") {
    const why =
      wants === "classes"
        ? "Classes come in from the 3-month plan. Start monthly, try a class on your first visit, and step up when you're sure."
        : pt
          ? "Start monthly and add personal training. Twelve one-to-one sessions is enough to find out if it's for you."
          : freq === "1-2"
            ? `Even at two visits a week, monthly beats day passes (${inr(GYM.dayPass)} each) and it includes a locker.`
            : "The simplest start. Renew when the month's up, or don't. No joining fee, no drama.";
    return { plan: by("m1"), why, pt };
  }
  if (horizon === "season") {
    if (wants === "classes") return { plan: by("m6"), why: "You want the classes, so six months: all group classes are yours, plus a diet consultation. Forty rupees a day.", pt };
    return {
      plan: by("m3"),
      why: pt
        ? "Three months on the floor with personal training layered on top. Your coach sets the plan; the membership covers the rest of the week."
        : "Three months is a proper season. Forty-four a day, and two classes a week in case you get curious.",
      pt,
    };
  }
  return {
    plan: by("m12"),
    why:
      freq === "5+"
        ? "You'll be here most days, so the yearly is barely ₹33 a day. Every class, four diet consultations, and a month's freeze for when life happens."
        : "The yearly works out to ₹33 a day, with every class, four diet consultations, and a month's freeze for holidays or a bad knee.",
    pt,
  };
}

function Choice<T extends string>({ q, options, value, onChange }: { q: string; options: { id: T; label: string }[]; value: T; onChange: (v: T) => void }) {
  return (
    <fieldset>
      <legend className="font-display text-base font-bold leading-tight wdth-100 sm:text-xl">{q}</legend>
      <div className="mt-3 flex flex-wrap gap-2" role="radiogroup">
        {options.map((o) => {
          const on = o.id === value;
          return (
            <button
              key={o.id}
              type="button"
              role="radio"
              aria-checked={on}
              onClick={() => onChange(o.id)}
              className={`min-h-[2.75rem] border-2 border-ink px-4 py-2 text-left font-display text-[14px] font-semibold leading-snug wdth-95 transition-colors sm:text-[15px] ${on ? "bg-ink text-cream" : "bg-transparent hover:bg-ink/5"}`}
            >
              {o.label}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

export function Plans() {
  const { open } = useBooking();
  const [freq, setFreq] = useState<Freq>("3-4");
  const [wants, setWants] = useState<Wants>("classes");
  const [horizon, setHorizon] = useState<Horizon>("season");
  const rec = recommend(freq, wants, horizon);

  return (
    <section id="plans" className="scroll-mt-[var(--nav-h)] bg-paper text-ink">
      <div className="mx-auto max-w-[1500px] px-4 py-20 sm:px-6 md:py-28 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          {/* Finder */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-[calc(var(--nav-h)+2rem)]">
              <h2 className="font-display text-[clamp(2.1rem,5.5vw,5rem)] font-bold leading-[0.92] tracking-[-0.02em] wdth-106">
                Which kind of member will you be?
              </h2>
              <p className="mt-4 max-w-[46ch] text-[15px] leading-relaxed text-ink/70 sm:mt-5 sm:text-[17px]">
                Three quick answers and we'll point at a plan. Every plan starts the same way: a visit, then an induction.
              </p>
              <div className="mt-8 grid gap-6 sm:mt-9 sm:gap-7">
                <Choice q="How often will you realistically come?" options={FREQ} value={freq} onChange={setFreq} />
                <Choice q="What do you want from it?" options={WANTS} value={wants} onChange={setWants} />
                <Choice q="How long are you in for?" options={HORIZON} value={horizon} onChange={setHorizon} />
              </div>

              <div key={rec.plan.id + String(rec.pt)} className="animate-rise mt-9 border-l-4 border-orange bg-cream p-5 sm:p-6">
                <p className="font-display text-sm font-semibold uppercase tracking-wider text-ink/55 wdth-85">Our suggestion</p>
                <p className="mt-1 font-display text-2xl font-bold leading-tight wdth-108 sm:text-4xl">
                  {rec.plan.name}
                  <span className="ml-3 text-lg font-semibold text-orange-deep wdth-95 sm:text-xl">{inr(perDay(rec.plan))} a day</span>
                </p>
                <p className="mt-3 text-[15px] leading-relaxed text-ink/75">{rec.why}</p>
                {rec.pt && (
                  <p className="mt-2 text-[15px] leading-relaxed text-ink/75">
                    Add personal training: <strong className="text-ink">{inr(PT.price)}</strong> a month for {PT.sessions} one-to-one sessions, {PT.note}.
                  </p>
                )}
                <button type="button" onClick={() => open({ planId: rec.plan.id })} className="btn btn-orange mt-5 h-12 px-5 text-sm sm:text-base">
                  Book a visit
                  <ArrowRight size={18} strokeWidth={2.5} />
                </button>
              </div>
            </div>
          </div>

          {/* Ledger */}
          <div className="lg:col-span-7">
            <div className="flex items-end justify-between border-b-2 border-ink pb-3 font-display text-xs font-semibold uppercase tracking-wider text-ink/55 wdth-85">
              <span>Membership</span>
              <span>No joining fee until {GYM.noJoiningFeeUntil}</span>
            </div>
            <ul>
              {PLANS.map((p, i) => {
                const on = p.id === rec.plan.id;
                return (
                  <li
                    key={p.id}
                    className={`relative grid grid-cols-[auto_1fr] items-start gap-x-4 gap-y-4 border-b border-ink/15 py-5 transition-colors duration-300 sm:grid-cols-[3.5rem_1fr_auto] sm:items-center sm:py-6 ${
                      on ? "-mx-4 bg-ink px-4 text-cream sm:-mx-6 sm:px-6" : ""
                    }`}
                  >
                    <span className="flex items-end gap-[3px] self-center" aria-hidden>
                      {Array.from({ length: i + 1 }, (_, k) => (
                        <i key={k} className={`block w-[5px] rounded-[1px] ${on ? "bg-orange" : "bg-ink"}`} style={{ height: `${22 + k * 5}px` }} />
                      ))}
                    </span>
                    <div>
                      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                        <h3 className="font-display text-xl font-bold leading-none wdth-105 sm:text-3xl">{p.name}</h3>
                        {on && <span className="bg-orange px-1.5 py-0.5 font-display text-[11px] font-bold uppercase tracking-wider text-ink wdth-90">Suggested</span>}
                      </div>
                      <ul className={`mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm ${on ? "text-cream/75" : "text-ink/65"}`}>
                        {p.includes.map((inc) => (
                          <li key={inc} className="flex items-center gap-1.5">
                            <Check size={14} strokeWidth={3} className={on ? "text-orange" : "text-orange-deep"} />
                            {inc}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="col-span-2 flex items-center justify-between gap-4 sm:col-span-1 sm:block sm:text-right">
                      <div>
                        <div className="font-display text-2xl font-bold leading-none tracking-tight wdth-110 sm:text-4xl">{inr(p.price)}</div>
                        <div className={`mt-1 text-xs ${on ? "text-cream/60" : "text-ink/55"}`}>
                          {p.months === 1 ? "a month" : `for ${p.months} months`} · {inr(perDay(p))} a day
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => open({ planId: p.id })}
                        className={`mt-0 font-display text-sm font-bold underline decoration-2 underline-offset-4 wdth-95 sm:mt-3 ${on ? "text-orange hover:text-cream" : "text-ink hover:text-orange-deep"}`}
                      >
                        Book a visit →
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>

            <dl className="mt-8 grid gap-x-8 gap-y-5 text-sm sm:grid-cols-2">
              <div>
                <dt className="font-display font-bold uppercase tracking-wider wdth-90">Personal training</dt>
                <dd className="mt-1 text-ink/70">
                  {inr(PT.price)} a month for {PT.sessions} one-to-one sessions, {PT.note}. Your coach programmes the rest of your week too.
                </dd>
              </div>
              <div>
                <dt className="font-display font-bold uppercase tracking-wider wdth-90">Just passing through</dt>
                <dd className="mt-1 text-ink/70">Day pass {inr(GYM.dayPass)}. Ask at the front desk when you drop in.</dd>
              </div>
              <div>
                <dt className="font-display font-bold uppercase tracking-wider wdth-90">Paying</dt>
                <dd className="mt-1 text-ink/70">{GYM.payments.join(", ")}. {GYM.refund}</dd>
              </div>
              <div>
                <dt className="font-display font-bold uppercase tracking-wider wdth-90">Not sure?</dt>
                <dd className="mt-1 text-ink/70">
                  <a
                    href={`https://wa.me/${GYM.whatsappNumber}?text=${encodeURIComponent(`Hi ${GYM.name}, I'm trying to pick a membership plan.`)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-ink underline decoration-orange decoration-2 underline-offset-4"
                  >
                    WhatsApp {GYM.whatsapp}
                  </a>{" "}
                  and we'll help you pick the right plan.
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
