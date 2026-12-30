import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { ArrowRight, CalendarPlus, MessageCircle, X } from "lucide-react";
import { useBooking } from "@/lib/booking-context";
import { useScrollLock } from "@/lib/hooks";
import { DAY_LONG, DAY_SHORT, GYM, SERVICE_PROGRAMS, arrivalHours, fmtHour } from "@/lib/data";
import { bookingDate, clearSavedBooking, makeICS, submitTrialBooking, toLocalDateString, type Level, type TrialConfirmation } from "@/lib/api";
import logoImg from "@/assets/logo.jpg";

type DayOption = { date: Date; key: string; hours: number[] };

function buildDays(now: Date): DayOption[] {
  const out: DayOption[] = [];
  for (let i = 0; i < 10 && out.length < 7; i++) {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i);
    const hours = arrivalHours(d.getDay()).filter((h) => i > 0 || h > now.getHours());
    if (hours.length) out.push({ date: d, key: toLocalDateString(d), hours });
  }
  return out;
}

const longDate = (d: Date) => d.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" });

const LEVELS: { id: Level; label: string }[] = [
  { id: "new", label: "Complete beginner" },
  { id: "returning", label: "Coming back after a break" },
  { id: "regular", label: "I train regularly" },
];

const label = "font-display text-[11px] font-semibold uppercase tracking-wider text-ink/55 wdth-85";
const chip = (on: boolean) =>
  `border-2 font-display font-semibold wdth-95 transition-colors ${on ? "border-ink bg-ink text-cream" : "border-ink/20 bg-paper hover:border-ink"}`;
const field =
  "mt-1.5 h-12 w-full border-2 border-ink/25 bg-paper px-3 text-base text-ink outline-none transition-colors placeholder:text-ink/35 focus:border-ink";

function VisitForm({ onDone }: { onDone: (c: TrialConfirmation) => void }) {
  const { prefill } = useBooking();
  const days = useMemo(() => buildDays(new Date()), []);

  const [di, setDi] = useState(() => {
    if (prefill.day !== undefined) {
      const i = days.findIndex((d) => d.date.getDay() === prefill.day);
      if (i >= 0) return i;
    }
    return 0;
  });
  const day = days[di];
  const defaultHour = day.hours.includes(10) ? 10 : day.hours[0];
  const [hour, setHour] = useState(() => (prefill.hour !== undefined && day.hours.includes(prefill.hour) ? prefill.hour : defaultHour));
  const [serviceId, setServiceId] = useState<string | undefined>(prefill.serviceId);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [level, setLevel] = useState<Level>("new");
  const [status, setStatus] = useState<"idle" | "busy" | "error">("idle");
  const [tried, setTried] = useState(false);
  const nameRef = useRef<HTMLInputElement>(null);

  const pickDay = (i: number) => {
    const d = days[i];
    setDi(i);
    if (!d.hours.includes(hour)) {
      setHour(d.hours.includes(10) ? 10 : d.hours[0]);
    }
  };

  const digits = phone.replace(/\D/g, "").replace(/^91(?=\d{10}$)/, "");
  const errors = {
    name: name.trim().length < 2 ? "Your name, so we know who to expect." : "",
    phone: !/^[6-9]\d{9}$/.test(digits) ? "A 10-digit mobile number, please." : "",
  };
  const valid = !errors.name && !errors.phone;

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setTried(true);
    if (!valid) {
      if (errors.name) nameRef.current?.focus();
      return;
    }
    setStatus("busy");
    try {
      const c = await submitTrialBooking({
        name: name.trim(),
        phone: digits,
        date: day.key,
        hour,
        serviceId,
        level,
        source: "website",
      });
      onDone(c);
    } catch {
      setStatus("error");
    }
  };

  return (
    <form onSubmit={submit} noValidate className="flex min-h-full flex-col">
      <div className="flex-1 space-y-8 px-5 pb-6 pt-6 sm:px-7">
        <div>
          <h3 className="font-display text-3xl font-bold leading-none wdth-108 sm:text-4xl">Plan your visit.</h3>
          <p className="mt-2 text-[15px] leading-relaxed text-ink/70">
            Pick a day and time to visit {GYM.name} on Ratanpur Rd, then confirm on WhatsApp if you'd like membership or fee details ahead of time.
          </p>
        </div>

        {/* When */}
        <section>
          <p className={label}>Which day (Sundays closed)</p>
          <div className="mt-2 grid grid-cols-7 gap-1.5">
            {days.map((d, i) => (
              <button key={d.key} type="button" aria-pressed={i === di} onClick={() => pickDay(i)} className={`flex flex-col items-center py-2 ${chip(i === di)}`}>
                <span className="text-[10px] uppercase leading-none opacity-70">{DAY_SHORT[d.date.getDay()]}</span>
                <span className="mt-1 text-xl font-bold leading-none">{d.date.getDate()}</span>
              </button>
            ))}
          </div>
          <p className="mt-2 text-xs text-ink/55">{longDate(day.date)} · Hours: 5:00 AM – 9:30 PM</p>

          <p className={`${label} mt-5`}>Arrive around</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {day.hours.map((h) => (
              <button key={h} type="button" aria-pressed={h === hour} onClick={() => setHour(h)} className={`flex h-10 items-center px-3 text-sm ${chip(h === hour)}`}>
                {fmtHour(h)}
              </button>
            ))}
          </div>

          <p className={`${label} mt-5`}>Interested in</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            <button type="button" aria-pressed={!serviceId} onClick={() => setServiceId(undefined)} className={`h-10 px-3 text-sm ${chip(!serviceId)}`}>
              General visit
            </button>
            {SERVICE_PROGRAMS.map((s) => (
              <button key={s.id} type="button" aria-pressed={serviceId === s.id} onClick={() => setServiceId(s.id)} className={`h-10 px-3 text-sm ${chip(serviceId === s.id)}`}>
                {s.name}
              </button>
            ))}
          </div>
        </section>

        {/* Who */}
        <section className="grid gap-4">
          <div>
            <label htmlFor="visit-name" className={label}>
              Your name
            </label>
            <input ref={nameRef} id="visit-name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" placeholder="As you'd like us to call you" className={field} />
            {tried && errors.name && <p className="mt-1 text-xs font-semibold text-orange-deep">{errors.name}</p>}
          </div>
          <div>
            <label htmlFor="visit-phone" className={label}>
              Mobile number
            </label>
            <div className="relative">
              <span className="pointer-events-none absolute left-3 top-1/2 mt-[3px] -translate-y-1/2 font-display text-sm font-semibold text-ink/50">+91</span>
              <input
                id="visit-phone"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                type="tel"
                inputMode="numeric"
                autoComplete="tel-national"
                placeholder="99710 68750"
                className={`${field} pl-12`}
              />
            </div>
            {tried && errors.phone && <p className="mt-1 text-xs font-semibold text-orange-deep">{errors.phone}</p>}
          </div>
          <div>
            <p className={label}>Experience level</p>
            <div className="mt-2 flex flex-wrap gap-1.5" role="radiogroup">
              {LEVELS.map((l) => (
                <button key={l.id} type="button" role="radio" aria-checked={level === l.id} onClick={() => setLevel(l.id)} className={`h-10 px-3 text-sm ${chip(level === l.id)}`}>
                  {l.label}
                </button>
              ))}
            </div>
          </div>
        </section>
      </div>

      <div className="sticky bottom-0 border-t-2 border-ink bg-cream px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-4 sm:px-7">
        <p className="mb-3 font-display text-sm font-semibold wdth-95">
          {DAY_LONG[day.date.getDay()]} {day.date.getDate()}, around {fmtHour(hour)}
          {serviceId ? ` · ${SERVICE_PROGRAMS.find((s) => s.id === serviceId)?.name}` : ""}
        </p>
        <button type="submit" disabled={status === "busy"} className="btn btn-orange h-14 w-full text-base disabled:cursor-wait disabled:opacity-70">
          {status === "busy" ? "Saving your visit…" : "Save my visit pass"}
          {status !== "busy" && <ArrowRight size={18} strokeWidth={2.5} />}
        </button>
        {status === "error" && (
          <p className="mt-2 text-xs font-semibold text-orange-deep">
            That didn't go through. Try again, or{" "}
            <a href={`https://wa.me/${GYM.whatsappNumber}`} target="_blank" rel="noreferrer" className="underline">
              WhatsApp us
            </a>
            .
          </p>
        )}
      </div>
    </form>
  );
}

function Ticket({ b, fresh, onClose, onReset }: { b: TrialConfirmation; fresh: boolean; onClose: () => void; onReset: () => void }) {
  const date = bookingDate(b);
  const service = b.serviceId ? SERVICE_PROGRAMS.find((s) => s.id === b.serviceId) : undefined;
  const [heavy, setHeavy] = useState(!fresh);
  useEffect(() => {
    const t = setTimeout(() => setHeavy(true), 60);
    return () => clearTimeout(t);
  }, []);
  const first = b.name.split(" ")[0];
  const where = `${GYM.address.l1}, ${GYM.address.l2}, ${GYM.address.l3}`;

  const addToCalendar = () => {
    const blob = makeICS(
      b,
      `Visit to ${GYM.name}`,
      where,
      `Ref ${b.reference}. Arrive around ${fmtHour(b.hour)}${service ? ` — interested in ${service.name}` : ""}. Phone: ${GYM.phone}`
    );
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `afitlife-visit-${b.date}.ics`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  };
  const wa = `https://wa.me/${GYM.whatsappNumber}?text=${encodeURIComponent(
    `Hi ${GYM.name}, I'm planning to visit on ${longDate(date)} around ${fmtHour(b.hour)}${service ? ` (interested in ${service.name})` : ""}. Ref: ${b.reference}. — ${b.name}`
  )}`;

  return (
    <div className="px-5 pb-8 pt-6 sm:px-7">
      <h3
        className="font-display text-5xl leading-none tracking-tight sm:text-6xl"
        style={{ fontVariationSettings: heavy ? '"wdth" 110, "wght" 900' : '"wdth" 70, "wght" 200', transition: "font-variation-settings .9s cubic-bezier(.2,1.4,.35,1)" }}
      >
        See you soon, {first}.
      </h3>
      <p className="mt-3 text-[15px] leading-relaxed text-ink/70">
        Tap <strong className="text-ink">Send to WhatsApp</strong> below to notify {GYM.name} ({GYM.phone}) directly before you arrive.
      </p>

      <div className="animate-ticket relative mt-6 border-2 border-ink bg-paper" style={{ animationDelay: fresh ? ".15s" : "0s" }}>
        <div className="flex items-center justify-between bg-ink px-5 py-2.5 font-display text-[11px] font-bold uppercase tracking-wider text-cream wdth-90">
          <span>{GYM.name} · Visit Pass</span>
          <span>Begusarai</span>
        </div>
        <div className="grid gap-4 p-5">
          <div className="pr-28 sm:pr-36">
            <p className={label}>Name</p>
            <p className="font-display text-2xl font-bold leading-tight wdth-105">{b.name}</p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className={label}>Date</p>
              <p className="font-display text-lg font-bold leading-tight wdth-100">{date.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" })}</p>
            </div>
            <div>
              <p className={label}>Arrive around</p>
              <p className="font-display text-lg font-bold leading-tight wdth-100">{fmtHour(b.hour)}</p>
            </div>
          </div>
          {service && (
            <div>
              <p className={label}>Interested in</p>
              <p className="font-display text-lg font-bold leading-tight wdth-100">{service.name}</p>
            </div>
          )}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className={label}>Where</p>
              <p className="text-sm font-semibold leading-tight">
                {GYM.address.l1}
                <br />
                {GYM.address.l2}
              </p>
            </div>
            <div>
              <p className={label}>Reference</p>
              <p className="font-display text-lg font-bold leading-tight tabular-nums wdth-100">{b.reference}</p>
            </div>
          </div>
        </div>
        <div className="relative border-t-2 border-dashed border-ink/30 px-5 py-3 text-xs leading-relaxed text-ink/70">
          <span className="absolute -left-[11px] -top-[11px] h-5 w-5 rounded-full border-2 border-ink bg-cream" aria-hidden />
          <span className="absolute -right-[11px] -top-[11px] h-5 w-5 rounded-full border-2 border-ink bg-cream" aria-hidden />
          Plus Code: {GYM.address.plusCode}. Call {GYM.phone} to confirm hours or membership pricing.
        </div>
        <div
          className="animate-stamp pointer-events-none absolute right-4 top-12 border-[3px] border-orange-deep px-3 py-1 font-display text-2xl font-black uppercase tracking-wider text-orange-deep wdth-110 sm:right-6"
          style={{ animationDelay: fresh ? ".6s" : "0s" }}
          aria-hidden
        >
          Saved
        </div>
      </div>

      <div className="mt-5 grid gap-2 sm:grid-cols-2">
        <button type="button" onClick={addToCalendar} className="btn btn-ink h-12 px-4 text-sm">
          <CalendarPlus size={17} /> Add to calendar
        </button>
        <a href={wa} target="_blank" rel="noreferrer" className="btn btn-paper h-12 px-4 text-sm">
          <MessageCircle size={17} /> Send to WhatsApp
        </a>
      </div>
      <div className="mt-5 flex items-center justify-between text-sm">
        <button type="button" onClick={onReset} className="text-ink/60 underline underline-offset-4 hover:text-ink">
          Change or cancel
        </button>
        <button type="button" onClick={onClose} className="font-display font-bold underline decoration-orange decoration-2 underline-offset-4 wdth-95">
          Done
        </button>
      </div>
    </div>
  );
}

export function BookingDrawer() {
  const { isOpen, close, saved, setSaved } = useBooking();
  const [fresh, setFresh] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  useScrollLock(isOpen);

  useEffect(() => {
    if (!isOpen) return;
    setFresh(false);
    panel.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, close]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[70]">
      <button type="button" onClick={close} aria-label="Close booking" className="animate-fade absolute inset-0 bg-ink/60" />
      <div
        ref={panel}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-title"
        className="animate-sheet absolute inset-x-0 bottom-0 top-[max(1.5rem,6svh)] flex flex-col overflow-hidden rounded-t-2xl bg-cream text-ink shadow-2xl outline-none md:animate-drawer md:inset-y-0 md:left-auto md:right-0 md:w-[540px] md:rounded-none"
      >
        <header className="flex h-14 shrink-0 items-center justify-between bg-ink px-5 text-cream sm:px-7">
          <h2 id="booking-title" className="flex items-center gap-2.5 font-display text-lg font-bold wdth-105">
            <img src={logoImg} alt="" width={24} height={24} className="h-6 w-6 rounded bg-white object-contain p-0.5" />
            Book a visit
          </h2>
          <button type="button" onClick={close} aria-label="Close" className="grid h-9 w-9 place-items-center border-2 border-cream/30 hover:border-cream">
            <X size={18} />
          </button>
        </header>
        <div className="flex-1 overflow-y-auto overscroll-contain">
          {saved ? (
            <Ticket
              b={saved}
              fresh={fresh}
              onClose={close}
              onReset={() => {
                clearSavedBooking();
                setSaved(null);
              }}
            />
          ) : (
            <VisitForm
              onDone={(c) => {
                setFresh(true);
                setSaved(c);
              }}
            />
          )}
        </div>
      </div>
    </div>
  );
}
