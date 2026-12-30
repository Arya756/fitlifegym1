import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { useBooking } from "@/lib/booking-context";
import { CLASSES, COACHES, DAY_SHORT, GYM, fmtHour, type Coach } from "@/lib/data";

const PANEL: Record<Coach["tone"], string> = {
  ink: "bg-cream text-ink",
  cream: "bg-cream text-ink",
  orange: "bg-orange text-ink",
  peach: "bg-peach text-ink",
};

export function Coaches() {
  const { open } = useBooking();
  const [active, setActive] = useState<string | null>(null);

  return (
    <section id="coaches" className="scroll-mt-[var(--nav-h)] bg-ink text-cream">
      <div className="mx-auto max-w-[1500px] px-4 py-20 sm:px-6 md:py-28 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 className="font-display text-[clamp(2.1rem,5.5vw,5rem)] font-bold leading-[0.92] tracking-[-0.02em] wdth-106 lg:col-span-7">
            Four people you'll <span className="text-orange">get to know.</span>
          </h2>
          <p className="max-w-[46ch] text-[15px] leading-relaxed text-cream/70 sm:text-[17px] lg:col-span-5 lg:justify-self-end">
            Led by {GYM.owner}, our coaches run the floor and group sessions at {GYM.name}. Tap a card to see what they teach.
          </p>
        </div>

        <ul className="no-scrollbar -mx-4 mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:px-6 lg:mx-0 lg:grid lg:grid-cols-4 lg:gap-5 lg:overflow-visible lg:px-0">
          {COACHES.map((c, i) => {
            const cls = CLASSES.find((k) => k.coachId === c.id)!;
            const on = active === c.id;
            return (
              <li key={c.id} id={`coach-${c.id}`} className={`w-[78vw] shrink-0 snap-start scroll-mt-[calc(var(--nav-h)+1rem)] sm:w-[46vw] lg:w-auto ${i % 2 === 1 ? "lg:mt-12" : ""}`}>
                <article
                  className="group relative aspect-[3/4] cursor-pointer overflow-hidden bg-ink-2 select-none"
                  onClick={() => setActive(on ? null : c.id)}
                  aria-expanded={on}
                >
                  <img
                    src={c.photo}
                    alt={`${c.name}, ${c.role.toLowerCase()} at ${GYM.name}`}
                    className={`h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04] ${on ? "scale-[1.04]" : ""}`}
                    loading="lazy"
                  />
                  <span className="absolute left-4 top-3 font-display text-6xl font-black leading-none text-cream wdth-115 [text-shadow:0_2px_12px_rgba(0,0,0,.35)]" aria-hidden>
                    {c.years}
                    <span className="ml-1 align-top text-base font-bold wdth-90">yrs</span>
                  </span>

                  <div
                    className={`absolute inset-x-0 bottom-0 flex flex-col p-5 transition-transform duration-500 ease-[var(--ease-out-quart)] ${PANEL[c.tone]} ${
                      on ? "translate-y-0" : "translate-y-[calc(100%-5.5rem)] group-hover:translate-y-0"
                    }`}
                  >
                    <div>
                      <h3 className="font-display text-lg font-bold leading-tight wdth-104 xl:text-xl">{c.name}</h3>
                      <p className="mt-1 font-display text-xs font-semibold leading-snug wdth-95 sm:text-sm">
                        {c.role} · {c.teaches}
                      </p>
                    </div>
                    <p className="mt-3 text-[13px] leading-snug">{c.line}</p>
                    <p className="mt-2.5 text-[12px] leading-snug">
                      <span className="font-display font-bold uppercase tracking-wider wdth-85">Good for:</span> {c.goodFor}
                    </p>
                    <p className="mt-2.5 border-t border-ink/20 pt-2.5 font-display text-[12px] font-semibold wdth-92">
                      {cls.days.map((d) => DAY_SHORT[d]).join(" · ")} · {fmtHour(cls.start)} to {fmtHour(cls.end)} · {cls.seats} seats
                    </p>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        open({ serviceId: cls.id === "weight-mgmt" ? "pt-weight" : cls.id === "strength" ? "gym" : cls.id });
                      }}
                      className="btn btn-ink mt-4 h-11 px-4 text-sm"
                    >
                      Train with {c.first}
                      <ArrowRight size={16} strokeWidth={2.5} />
                    </button>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
