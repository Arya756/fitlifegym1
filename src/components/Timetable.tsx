import { useState } from "react";
import { ArrowRight, Users } from "lucide-react";
import { useBooking } from "@/lib/booking-context";
import { useNow } from "@/lib/hooks";
import { CLASSES, DAY_LONG, DAY_SHORT, GYM, HOURS, HOURS_NOTE, classesOn, fmtHour, type GymClass } from "@/lib/data";

const T0 = 5;
const T1 = 22;
const pct = (h: number) => ((h - T0) / (T1 - T0)) * 100;
const TICKS = [6, 9, 12, 15, 18, 21];
const ORDER = [1, 2, 3, 4, 5, 6, 0];

const TONE: Record<GymClass["tone"], string> = {
  ink: "bg-ink text-cream",
  orange: "bg-orange text-ink",
  cream: "bg-paper text-ink ring-2 ring-inset ring-ink",
  peach: "bg-peach text-ink",
};
const SWATCH: Record<GymClass["tone"], string> = {
  ink: "bg-ink",
  orange: "bg-orange",
  cream: "bg-paper ring-2 ring-inset ring-ink",
  peach: "bg-peach",
};

function liveLine(now: Date) {
  const day = now.getDay();
  const t = now.getHours() + now.getMinutes() / 60;
  const today = classesOn(day);
  const current = today.find((c) => t >= c.start && t < c.end);
  if (current) return `${current.name} is on right now.`;
  const next = today.find((c) => c.start > t);
  if (next) return `Next up today: ${next.name} at ${fmtHour(next.start)}.`;
  for (let i = 1; i <= 7; i++) {
    const d = (day + i) % 7;
    const cls = classesOn(d);
    if (cls.length) return `Next up: ${cls[0].name}, ${i === 1 ? "tomorrow" : DAY_LONG[d]} at ${fmtHour(cls[0].start)}.`;
  }
  return "";
}

export function Timetable() {
  const now = useNow();
  const { open } = useBooking();
  const [selected, setSelected] = useState<string | null>(null);
  const [focus, setFocus] = useState<string | null>(null);
  const today = now.getDay();
  const nowT = now.getHours() + now.getMinutes() / 60;
  const sel = CLASSES.find((c) => c.id === selected) ?? null;

  return (
    <section id="classes" className="scroll-mt-[var(--nav-h)] border-t-2 border-ink bg-cream text-ink">
      <div className="mx-auto max-w-[1500px] px-4 py-20 sm:px-6 md:py-28 lg:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="font-display text-[clamp(2.6rem,5.5vw,5rem)] font-bold leading-[0.9] tracking-[-0.02em] wdth-106">Hours &amp; floor options.</h2>
            <p className="mt-4 max-w-[56ch] text-[17px] leading-relaxed text-ink/70">
              <span className="font-semibold text-ink">
                {DAY_LONG[today]}, {now.toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" })}.
              </span>{" "}
              {liveLine(now)} Light bars are opening hours (5:00 AM – 9:30 PM Mon–Sat); the blocks are sample group sessions. {HOURS_NOTE}
            </p>
          </div>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Highlight a session">
            {CLASSES.map((c) => {
              const on = focus === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setFocus(on ? null : c.id)}
                  className={`flex h-10 items-center gap-2 border-2 px-3 font-display text-sm font-semibold wdth-95 transition-colors ${on ? "border-ink bg-ink text-cream" : "border-ink/20 hover:border-ink"}`}
                >
                  <span className={`h-3 w-3 ${SWATCH[c.tone]}`} />
                  {c.name}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <div className={`relative ${sel ? "lg:col-span-8" : "lg:col-span-12"}`}>
            <div className="relative ml-11 h-5 sm:ml-16">
              {TICKS.map((h) => (
                <span key={h} className="absolute -translate-x-1/2 whitespace-nowrap font-display text-[11px] font-semibold uppercase text-ink/50 wdth-85" style={{ left: `${pct(h)}%` }}>
                  {fmtHour(h)}
                </span>
              ))}
            </div>
            <ol className="relative">
              <div className="pointer-events-none absolute inset-y-0 left-11 right-0 sm:left-16" aria-hidden>
                {TICKS.map((h) => (
                  <span key={h} className="absolute inset-y-0 w-px bg-ink/10" style={{ left: `${pct(h)}%` }} />
                ))}
                {nowT >= T0 && nowT <= T1 && (
                  <span className="absolute inset-y-0 w-0.5 bg-orange" style={{ left: `${pct(nowT)}%` }}>
                    <span className="absolute -top-0.5 left-1 font-display text-[10px] font-bold uppercase text-orange-deep wdth-90">now</span>
                  </span>
                )}
              </div>
              {ORDER.map((d) => {
                const isToday = d === today;
                const cls = classesOn(d);
                return (
                  <li key={d} className={`flex items-stretch border-t border-ink/15 last:border-b ${isToday ? "bg-orange/[0.07]" : ""}`}>
                    <div className="flex w-11 shrink-0 flex-col justify-center py-3 sm:w-16">
                      <span className={`font-display text-sm font-bold uppercase leading-none wdth-95 sm:text-base ${isToday ? "text-orange-deep" : ""}`}>{DAY_SHORT[d]}</span>
                      {isToday && <span className="mt-1 font-display text-[10px] font-semibold uppercase tracking-wider text-orange-deep wdth-85">today</span>}
                    </div>
                    <div className="relative h-14 flex-1 sm:h-16">
                      {HOURS[d].map((w) => (
                        <span key={w.open} className="absolute inset-y-3 bg-ink/[0.07] sm:inset-y-3.5" style={{ left: `${pct(w.open)}%`, width: `${pct(w.close) - pct(w.open)}%` }} aria-hidden />
                      ))}
                      {cls.map((c) => {
                        const dim = focus && focus !== c.id;
                        const left = pct(c.start);
                        const width = pct(c.end) - pct(c.start);
                        const flip = left > 60;
                        const past = isToday && nowT > c.end;
                        return (
                          <button
                            key={c.id}
                            type="button"
                            onClick={() => setSelected(selected === c.id && sel ? null : c.id)}
                            aria-label={`${c.name}, ${DAY_LONG[d]} ${fmtHour(c.start)} to ${fmtHour(c.end)}`}
                            className={`group absolute inset-y-2 transition-opacity duration-200 sm:inset-y-2.5 ${dim ? "opacity-20" : "opacity-100"}`}
                            style={{ left: `${left}%`, width: `${width}%`, minWidth: "14px" }}
                          >
                            <span
                              className={`block h-full w-full transition-transform duration-200 group-hover:scale-y-110 ${TONE[c.tone]} ${selected === c.id ? "outline outline-[3px] outline-offset-2 outline-orange-deep" : ""} ${past ? "opacity-50" : ""}`}
                            />
                            <span
                              className={`absolute top-1/2 -translate-y-1/2 whitespace-nowrap font-display text-xs font-semibold leading-tight wdth-92 sm:text-sm ${
                                flip ? "right-full mr-2 text-right" : "left-full ml-2 text-left"
                              }`}
                            >
                              {c.name}
                              <span className="block text-[10px] font-medium text-ink/55 sm:text-[11px]">{fmtHour(c.start)}</span>
                            </span>
                          </button>
                        );
                      })}
                      {!cls.length && (
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 whitespace-nowrap font-display text-xs font-semibold uppercase tracking-wider text-ink/45 wdth-90">
                          Closed (Sunday)
                        </span>
                      )}
                    </div>
                  </li>
                );
              })}
            </ol>
            <p className="mt-4 text-xs text-ink/60">{GYM.holidayNotice} Sample weekly batch times shown; confirm live timings at reception.</p>
          </div>

          {sel && (
            <aside key={sel.id} className="animate-rise lg:col-span-4" aria-live="polite">
              <div className={`p-6 sm:p-7 ${TONE[sel.tone]} ${sel.tone === "cream" ? "ring-ink" : ""}`}>
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-display text-3xl font-bold leading-none wdth-108 sm:text-4xl">{sel.name}</h3>
                  <button type="button" onClick={() => setSelected(null)} className="font-display text-sm font-semibold underline underline-offset-4 opacity-70 hover:opacity-100">
                    close
                  </button>
                </div>
                <p className="mt-3 font-display text-base font-semibold wdth-95">
                  {sel.days.map((d) => DAY_SHORT[d]).join(" · ")} · {fmtHour(sel.start)} to {fmtHour(sel.end)}
                </p>
                <p className="mt-4 text-[15px] leading-relaxed opacity-80">{sel.blurb}</p>
                <dl className="mt-5 grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <dt className="font-display text-[11px] font-semibold uppercase tracking-wider opacity-60 wdth-85">Level</dt>
                    <dd className="font-semibold">{sel.level}</dd>
                  </div>
                  <div>
                    <dt className="font-display text-[11px] font-semibold uppercase tracking-wider opacity-60 wdth-85">Batch size</dt>
                    <dd className="flex items-center gap-1.5 font-semibold">
                      <Users size={14} /> ~{sel.seats} spots
                    </dd>
                  </div>
                </dl>
                <button
                  type="button"
                  onClick={() => open({ serviceId: sel.id === "weight-mgmt" ? "pt-weight" : sel.id === "strength" ? "gym" : sel.id, day: sel.days.find((d) => d !== today) })}
                  className="btn btn-ink mt-6 h-12 w-full px-5 text-sm sm:text-base"
                >
                  Visit for this session
                  <ArrowRight size={18} strokeWidth={2.5} />
                </button>
              </div>
            </aside>
          )}
        </div>
      </div>
    </section>
  );
}
