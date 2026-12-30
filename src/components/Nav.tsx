import { useEffect, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { useBooking } from "@/lib/booking-context";
import { useNow, useScrollLock } from "@/lib/hooks";
import { GYM, HOURS_ROWS, openStatus } from "@/lib/data";
import { bookingDate } from "@/lib/api";
import logoImg from "@/assets/logo.jpg";

const LINKS: [string, string][] = [
  ["Membership", "#plans"],
  ["Hours & Floor", "#classes"],
  ["Training", "#coaches"],
  ["Visit", "#visit"],
];

export function Logo({ className = "" }: { className?: string }) {
  return (
    <a href="#top" className={`flex items-center gap-2.5 ${className}`} aria-label={`${GYM.name} — back to top`}>
      <img
        src={logoImg}
        alt=""
        width={34}
        height={34}
        className="h-8 w-8 rounded-md bg-white object-contain p-0.5 sm:h-9 sm:w-9"
      />
      <span
        className="font-display text-[1.4rem] leading-none tracking-tight"
        style={{ fontWeight: "calc(560 + var(--load) * 340)", fontVariationSettings: '"wdth" 102', transition: "font-weight .6s" }}
      >
        {GYM.short}
      </span>
    </a>
  );
}

export function StatusDot({ className = "" }: { className?: string }) {
  const now = useNow();
  const s = openStatus(now);
  return (
    <span className={`items-center gap-2 text-sm ${className}`}>
      <span className={`inline-block h-2 w-2 rounded-full ${s.open ? "bg-orange text-orange animate-pulse-dot" : "bg-stone"}`} aria-hidden />
      <span className="font-semibold">{s.label}</span>
      <span className="opacity-60">· {s.detail}</span>
    </span>
  );
}

export function Nav() {
  const { open, saved } = useBooking();
  const [menu, setMenu] = useState(false);
  useScrollLock(menu);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const ctaLabel = saved
    ? `Your visit · ${bookingDate(saved).toLocaleDateString("en-IN", { weekday: "short", day: "numeric" })}`
    : "Book a visit";

  return (
    <header className="sticky top-0 z-50 h-[var(--nav-h)] bg-ink text-cream">
      <div className="mx-auto flex h-full max-w-[1500px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Logo />
        <nav className="hidden items-center gap-7 md:flex" aria-label="Sections">
          {LINKS.map(([label, href]) => (
            <a key={href} href={href} className="font-display text-[15px] font-semibold uppercase tracking-wider text-cream/80 wdth-90 transition-colors hover:text-orange">
              {label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <StatusDot className="hidden lg:inline-flex" />
          <button type="button" onClick={() => open()} className="btn btn-orange btn-on-ink h-10 px-4 text-[13px] sm:text-sm">
            {ctaLabel}
            <ArrowRight size={16} strokeWidth={2.5} className="hidden sm:block" />
          </button>
          <button
            type="button"
            onClick={() => setMenu((m) => !m)}
            aria-expanded={menu}
            aria-controls="mobile-menu"
            aria-label={menu ? "Close menu" : "Open menu"}
            className="grid h-10 w-10 place-items-center border-2 border-cream/30 md:hidden"
          >
            {menu ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {menu && (
        <div id="mobile-menu" className="fixed inset-x-0 bottom-0 top-[var(--nav-h)] z-40 flex flex-col overflow-y-auto bg-ink px-6 pb-10 pt-8 text-cream md:hidden">
          <nav className="flex flex-col gap-2" aria-label="Sections">
            {LINKS.map(([label, href], i) => (
              <a
                key={href}
                href={href}
                onClick={() => setMenu(false)}
                className="animate-rise flex items-baseline justify-between border-b border-cream/15 py-4 font-display text-4xl font-bold uppercase leading-none wdth-105 sm:text-5xl"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                {label}
                <span className="font-display text-base font-medium text-orange wdth-80">0{i + 1}</span>
              </a>
            ))}
          </nav>
          <div className="mt-8 grid gap-6 text-sm">
            <StatusDot className="inline-flex" />
            <div className="grid gap-1">
              {HOURS_ROWS.map((r) => (
                <div key={r.days} className="flex justify-between gap-4 border-b border-cream/10 py-1.5">
                  <span className="opacity-70">{r.days}</span>
                  <span className="font-semibold">{r.times}</span>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              <a href={GYM.phoneHref} className="font-semibold underline-offset-4 hover:underline">
                Call {GYM.phone}
              </a>
              <a href={`https://wa.me/${GYM.whatsappNumber}`} target="_blank" rel="noreferrer" className="font-semibold underline-offset-4 hover:underline">
                WhatsApp
              </a>
              <a href={GYM.instagramUrl} target="_blank" rel="noreferrer" className="font-semibold underline-offset-4 hover:underline">
                {GYM.instagram}
              </a>
              <a href={GYM.youtubeUrl} target="_blank" rel="noreferrer" className="font-semibold underline-offset-4 hover:underline">
                YouTube {GYM.youtube}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
