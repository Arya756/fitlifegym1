import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { useReducedMotion, useScrollProgress } from "@/lib/hooks";
import { useBooking } from "@/lib/booking-context";
import { GYM } from "@/lib/data";

const MILESTONES = [
  {
    day: 1,
    title: "Day one on Ratanpur Rd.",
    text: `Walk into ${GYM.name} near the police station in Ratanpur, check out the machines and floor space, and ask the front desk about membership options.`,
  },
  {
    day: 3,
    title: "Sore, mostly in a good way.",
    text: "You come back anyway, keep the weights manageable, and leave feeling better than you arrived. Consistency beats intensity on week one.",
  },
  {
    day: 7,
    title: "One week in.",
    text: "You know your way around the racks and machines, and you've found the time of day that fits your schedule between 5:00 AM and 9:30 PM.",
  },
  {
    day: 14,
    title: "Mix up the training.",
    text: "Explore the fitness options on offer, whether that's standard strength training, Crossfit, Zumba, or asking about personal training.",
  },
  {
    day: 21,
    title: "The habit does the work now.",
    text: "You don't debate whether to go anymore. You pack your bag, show up, and put the session in.",
  },
  {
    day: 30,
    title: "A month in.",
    text: `There are a few more plates on the bar than there were on day one. ${GYM.line}.`,
  },
];

export function FirstMonth() {
  const wrap = useRef<HTMLElement>(null);
  const raw = useScrollProgress(wrap);
  const reduced = useReducedMotion();
  const { open } = useBooking();
  const p = reduced ? 1 : raw;
  const day = Math.max(1, Math.min(30, Math.ceil(p * 30)));
  const stop = [...MILESTONES].reverse().find((m) => day >= m.day)!;

  return (
    <section ref={wrap} className="relative bg-ink text-cream" style={{ height: reduced ? "auto" : "300vh" }} aria-label="Your first thirty days">
      <div className={`${reduced ? "" : "sticky top-[var(--nav-h)] h-[calc(100svh-var(--nav-h))] overflow-hidden"} flex flex-col`}>
        <div className="mx-auto grid w-full max-w-[1500px] flex-1 grid-cols-1 content-center gap-8 px-4 py-8 sm:px-6 lg:grid-cols-12 lg:items-center lg:gap-12 lg:px-8">
          <div className="order-2 lg:order-1 lg:col-span-5">
            <h2 className="font-display text-[clamp(1.9rem,3.6vw,3.2rem)] font-bold leading-[0.95] tracking-tight wdth-104">
              The first thirty days, <span className="text-orange">honestly.</span>
            </h2>
            <div key={stop.day} className="animate-rise mt-6 max-w-[42ch] lg:mt-8">
              <h3 className="font-display text-xl font-bold leading-tight wdth-100 sm:text-2xl">{stop.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-cream/70 sm:text-lg">{stop.text}</p>
            </div>
            <button type="button" onClick={() => open()} className="btn btn-orange btn-on-ink mt-7 h-12 px-5 text-sm sm:text-base">
              Book a gym visit
              <ArrowRight size={18} strokeWidth={2.5} />
            </button>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-7">
            <div className="mb-3 flex items-end justify-between gap-4 sm:mb-5 lg:ml-auto lg:w-[min(100%,calc((100svh-var(--nav-h)-17rem)*1.2))]">
              <div
                className="font-display leading-none tabular-nums"
                style={{ fontSize: "clamp(4rem, 12vw, 9.5rem)", fontWeight: Math.round(250 + p * 650), fontVariationSettings: `"wdth" ${Math.round(72 + p * 48)}` }}
              >
                <span className="mr-2 align-top text-[0.3em] font-semibold text-orange wdth-90">Day</span>
                {day}
              </div>
              <p className="hidden max-w-[16ch] pb-2 text-right text-xs uppercase tracking-wider text-cream/45 sm:block">
                {reduced ? "A typical first month" : day < 30 ? "Keep scrolling to move through the month" : "That's a month. Nice."}
              </p>
            </div>
            <ol className="grid grid-cols-10 gap-1.5 sm:gap-2 lg:ml-auto lg:w-[min(100%,calc((100svh-var(--nav-h)-17rem)*1.2))] lg:grid-cols-6 lg:gap-2.5" aria-label="Thirty days">
              {Array.from({ length: 30 }, (_, i) => {
                const d = i + 1;
                const done = d < day;
                const now = d === day;
                const marked = MILESTONES.some((m) => m.day === d);
                return (
                  <li
                    key={d}
                    className={`relative aspect-square border font-display text-[10px] font-semibold leading-none transition-[background-color,border-color,transform] duration-300 sm:text-xs lg:text-sm ${
                      now
                        ? "scale-[1.06] border-cream bg-cream text-ink"
                        : done
                          ? "border-orange bg-orange text-ink"
                          : "border-cream/20 bg-transparent text-cream/45"
                    }`}
                  >
                    <span className="absolute left-1 top-1 sm:left-1.5 sm:top-1.5">{d}</span>
                    {marked && !done && !now && <span className="absolute bottom-1 right-1 h-1.5 w-1.5 rounded-full bg-orange sm:bottom-1.5 sm:right-1.5" aria-hidden />}
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
