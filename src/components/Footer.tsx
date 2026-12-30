import { ArrowRight } from "lucide-react";
import { useBooking } from "@/lib/booking-context";
import { useInView } from "@/lib/hooks";
import { GYM, HOURS_ROWS } from "@/lib/data";
import { Logo } from "./Nav";

export function FinalCta() {
  const { open, saved } = useBooking();
  const { ref, seen } = useInView<HTMLDivElement>(0.4);
  return (
    <section className="border-t-2 border-ink bg-orange text-ink">
      <div ref={ref} className="mx-auto flex max-w-[1500px] flex-col gap-10 px-4 py-20 sm:px-6 md:py-28 lg:flex-row lg:items-end lg:justify-between lg:px-8">
        <h2 className="font-display text-[clamp(2.4rem,6.6vw,6.6rem)] leading-[0.88] tracking-[-0.03em]">
          <span className="block" style={{ fontVariationSettings: seen ? '"wdth" 110, "wght" 900' : '"wdth" 70, "wght" 200', transition: "font-variation-settings 1s cubic-bezier(.2,1.3,.35,1)" }}>
            Eat clean
          </span>
          <span className="block" style={{ fontVariationSettings: seen ? '"wdth" 110, "wght" 900' : '"wdth" 70, "wght" 200', transition: "font-variation-settings 1s cubic-bezier(.2,1.3,.35,1) .25s" }}>
            &amp; train dirty.
          </span>
        </h2>
        <div className="max-w-[26rem] lg:pb-3">
          <p className="text-lg leading-relaxed">
            Visit {GYM.name} on {GYM.address.l1}, {GYM.address.l2}. Ask about memberships, Crossfit, Zumba, or personal training at the front desk.
          </p>
          <button type="button" onClick={() => open()} className="btn btn-ink mt-6 h-14 w-full px-6 text-base sm:w-auto">
            {saved ? "See your visit" : "Book a visit"}
            <ArrowRight size={18} strokeWidth={2.5} />
          </button>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-ink text-cream">
      <div className="mx-auto grid max-w-[1500px] gap-10 px-4 py-14 pb-28 sm:px-6 md:grid-cols-12 md:pb-14 lg:px-8">
        <div className="md:col-span-4">
          <Logo />
          <p className="mt-4 max-w-[30ch] text-sm leading-relaxed text-cream/65">
            {GYM.name}. {GYM.line}. Est. {GYM.since} in Begusarai.
          </p>
          <p className="mt-4 text-sm text-cream/65">Owner: {GYM.owner}</p>
        </div>
        <div className="md:col-span-3">
          <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-orange wdth-85">Find us</h3>
          <address className="mt-3 text-sm not-italic leading-relaxed text-cream/80">
            {GYM.address.l1}
            <br />
            {GYM.address.l2}
            <br />
            {GYM.address.l3}
            <br />
            <span className="text-cream/55">Plus Code: {GYM.address.plusCode}</span>
          </address>
        </div>
        <div className="md:col-span-2">
          <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-orange wdth-85">Hours</h3>
          <dl className="mt-3 text-sm leading-relaxed text-cream/80">
            {HOURS_ROWS.map((r) => (
              <div key={r.days} className="mb-1.5">
                <dt className="text-cream/55">{r.days}</dt>
                <dd>{r.times}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="md:col-span-3">
          <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-orange wdth-85">Talk to us</h3>
          <ul className="mt-3 grid gap-1.5 text-sm text-cream/80">
            <li>
              <a href={GYM.phoneHref} className="hover:text-orange">
                {GYM.phone}
              </a>
            </li>
            <li>
              <a href={`https://wa.me/${GYM.whatsappNumber}`} target="_blank" rel="noreferrer" className="hover:text-orange">
                WhatsApp {GYM.whatsapp}
              </a>
            </li>
            <li>
              <a href={`mailto:${GYM.email}`} className="hover:text-orange">
                {GYM.email}
              </a>
            </li>
            <li>
              <a href={GYM.instagramUrl} target="_blank" rel="noreferrer" className="hover:text-orange">
                Instagram {GYM.instagram}
              </a>
            </li>
            <li>
              <a href={GYM.youtubeUrl} target="_blank" rel="noreferrer" className="hover:text-orange">
                YouTube {GYM.youtube}
              </a>
            </li>
          </ul>
        </div>
        <div className="border-t border-cream/15 pt-6 text-xs leading-relaxed text-cream/50 md:col-span-12">
          <p>
            Accepted payments: {GYM.payments.join(", ")}. {GYM.holidayNotice}
          </p>
          <p className="mt-2">© {new Date().getFullYear()} {GYM.name}, Begusarai. Photography for illustration.</p>
        </div>
      </div>
    </footer>
  );
}
