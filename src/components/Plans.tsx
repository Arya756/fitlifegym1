import { useState } from "react";
import { ArrowRight, Check, MessageCircle } from "lucide-react";
import { useBooking } from "@/lib/booking-context";
import { GYM, SERVICE_PROGRAMS } from "@/lib/data";

type Goal = "gym" | "classes" | "pt";

const GOALS: { id: Goal; label: string; serviceId: string; title: string; detail: string }[] = [
  {
    id: "gym",
    label: "Gym floor",
    serviceId: "gym",
    title: "Unisex Gym Floor",
    detail: "Access to modern strength and cardio machines on Ratanpur Rd. Ask at the front desk or on WhatsApp for monthly, 3-month, 6-month, or yearly fee options.",
  },
  {
    id: "classes",
    label: "Crossfit & Zumba",
    serviceId: "crossfit",
    title: "Crossfit & Zumba",
    detail: "Group Crossfit & Zumba options available. Message or call the gym to confirm current batch timings and whether classes are bundled with your plan.",
  },
  {
    id: "pt",
    label: "Personal trainer & weight management",
    serviceId: "pt-weight",
    title: "Get Your Own Trainer",
    detail: "Dedicated one-to-one guidance and weight management support. Ask Aman Prakash Gautam or the front desk for personal training pack pricing.",
  },
];

export function Plans() {
  const { open } = useBooking();
  const [goal, setGoal] = useState<Goal>("gym");
  const selected = GOALS.find((g) => g.id === goal)!;

  return (
    <section id="plans" className="scroll-mt-[var(--nav-h)] bg-paper text-ink">
      <div className="mx-auto max-w-[1500px] px-4 py-20 sm:px-6 md:py-28 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          {/* Inquiry / Selector */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-[calc(var(--nav-h)+2rem)]">
              <h2 className="font-display text-[clamp(2.1rem,5.5vw,5rem)] font-bold leading-[0.92] tracking-[-0.02em] wdth-106">
                Membership &amp; services.
              </h2>
              <p className="mt-4 max-w-[46ch] text-[15px] leading-relaxed text-ink/70 sm:mt-5 sm:text-[17px]">
                Public fee boards aren't listed online yet, though reviewers describe charges as nominal. Pick what you're looking for to book a visit or ask directly on WhatsApp.
              </p>

              <fieldset className="mt-9">
                <legend className="font-display text-lg font-bold leading-tight wdth-100 sm:text-xl">What are you interested in?</legend>
                <div className="mt-3 flex flex-wrap gap-2" role="radiogroup">
                  {GOALS.map((g) => {
                    const on = g.id === goal;
                    return (
                      <button
                        key={g.id}
                        type="button"
                        role="radio"
                        aria-checked={on}
                        onClick={() => setGoal(g.id)}
                        className={`min-h-[2.75rem] border-2 border-ink px-4 py-2 text-left font-display text-[14px] font-semibold leading-snug wdth-95 transition-colors sm:text-[15px] ${on ? "bg-ink text-cream" : "bg-transparent hover:bg-ink/5"}`}
                      >
                        {g.label}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <div key={selected.id} className="animate-rise mt-9 border-l-4 border-orange bg-cream p-5 sm:p-6">
                <p className="font-display text-sm font-semibold uppercase tracking-wider text-ink/55 wdth-85">Your selection</p>
                <p className="mt-1 font-display text-2xl font-bold leading-tight wdth-108 sm:text-4xl">{selected.title}</p>
                <p className="mt-3 text-[15px] leading-relaxed text-ink/75">{selected.detail}</p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <button type="button" onClick={() => open({ serviceId: selected.serviceId })} className="btn btn-orange h-12 px-5 text-sm sm:text-base">
                    Book a visit
                    <ArrowRight size={18} strokeWidth={2.5} />
                  </button>
                  <a
                    href={`https://wa.me/${GYM.whatsappNumber}?text=${encodeURIComponent(`Hi ${GYM.name}, I'd like to know the membership fees for ${selected.title}.`)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-paper h-12 px-5 text-sm sm:text-base"
                  >
                    <MessageCircle size={18} />
                    Ask on WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Services & Payment Ledger */}
          <div className="lg:col-span-7">
            <div className="flex items-end justify-between border-b-2 border-ink pb-3 font-display text-xs font-semibold uppercase tracking-wider text-ink/55 wdth-85">
              <span>Services &amp; Programs</span>
              <span>Rates at front desk</span>
            </div>
            <ul>
              {SERVICE_PROGRAMS.map((p, i) => {
                const on = p.id === selected.serviceId;
                return (
                  <li
                    key={p.id}
                    className={`relative grid grid-cols-[auto_1fr] items-start gap-x-4 gap-y-4 border-b border-ink/15 py-6 transition-colors duration-300 sm:grid-cols-[3.5rem_1fr_auto] sm:items-center ${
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
                        <h3 className="font-display text-xl font-bold leading-tight wdth-105 sm:text-3xl">{p.name}</h3>
                        <span className={`font-display text-[11px] font-bold uppercase tracking-wider wdth-90 ${on ? "text-orange" : "text-ink/55"}`}>{p.category}</span>
                      </div>
                      <p className={`mt-2 max-w-[52ch] text-sm leading-relaxed ${on ? "text-cream/80" : "text-ink/70"}`}>{p.blurb}</p>
                    </div>
                    <div className="col-span-2 flex items-center justify-between gap-4 sm:col-span-1 sm:block sm:text-right">
                      <button
                        type="button"
                        onClick={() => open({ serviceId: p.id })}
                        className={`font-display text-sm font-bold underline decoration-2 underline-offset-4 wdth-95 ${on ? "text-orange hover:text-cream" : "text-ink hover:text-orange-deep"}`}
                      >
                        Inquire / visit →
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>

            <dl className="mt-8 grid gap-x-8 gap-y-5 text-sm sm:grid-cols-2">
              <div>
                <dt className="font-display font-bold uppercase tracking-wider wdth-90">Accepted Payments</dt>
                <dd className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-ink/75">
                  {GYM.payments.map((pay) => (
                    <span key={pay} className="inline-flex items-center gap-1.5">
                      <Check size={14} strokeWidth={3} className="text-orange-deep" />
                      {pay}
                    </span>
                  ))}
                </dd>
              </div>
              <div>
                <dt className="font-display font-bold uppercase tracking-wider wdth-90">Membership Fees &amp; Day Pass</dt>
                <dd className="mt-1 text-ink/70">
                  Monthly, quarterly, half-yearly, yearly, and day-pass fees are confirmed directly at reception or by calling{" "}
                  <a href={GYM.phoneHref} className="font-semibold text-ink underline decoration-orange decoration-2 underline-offset-4">
                    {GYM.phone}
                  </a>
                  .
                </dd>
              </div>
              <div>
                <dt className="font-display font-bold uppercase tracking-wider wdth-90">Body Care &amp; Access</dt>
                <dd className="mt-1 text-ink/70">Unisex facility with Sauna and wheelchair-accessible car parking.</dd>
              </div>
              <div>
                <dt className="font-display font-bold uppercase tracking-wider wdth-90">Direct Contact</dt>
                <dd className="mt-1 text-ink/70">
                  <a href={`https://wa.me/${GYM.whatsappNumber}`} target="_blank" rel="noreferrer" className="font-semibold text-ink underline decoration-orange decoration-2 underline-offset-4">
                    WhatsApp {GYM.whatsapp}
                  </a>{" "}
                  or email{" "}
                  <a href={`mailto:${GYM.email}`} className="font-semibold text-ink underline decoration-orange decoration-2 underline-offset-4">
                    {GYM.email}
                  </a>
                  .
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
