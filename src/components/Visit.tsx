import { ArrowRight, AtSign, Mail, MapPin, MessageCircle, Phone, Play, Star } from "lucide-react";
import { useNow } from "@/lib/hooks";
import { GYM, HOURS_NOTE, HOURS_ROWS, REVIEWS, openStatus } from "@/lib/data";

export function Visit() {
  const now = useNow();
  const s = openStatus(now);

  return (
    <section id="visit" className="scroll-mt-[var(--nav-h)] bg-cream text-ink">
      <div className="mx-auto max-w-[1500px] px-4 py-20 sm:px-6 md:py-28 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="min-w-0 lg:col-span-5">
            <h2 className="font-display text-[clamp(2.1rem,5.5vw,5rem)] font-bold leading-[0.92] tracking-[-0.02em] wdth-106">Come and see it.</h2>
            <p className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 font-display text-xl font-bold leading-none wdth-104 sm:mt-6 sm:text-3xl" aria-live="polite">
              <span className={`inline-block h-3 w-3 rounded-full ${s.open ? "bg-orange text-orange animate-pulse-dot" : "bg-ink/30"}`} aria-hidden />
              {s.label}
              <span className="font-semibold text-ink/55 wdth-95">· {s.detail}</span>
            </p>
            <dl className="mt-6 border-t-2 border-ink">
              {HOURS_ROWS.map((r) => (
                <div key={r.days} className="flex items-baseline justify-between gap-6 border-b border-ink/15 py-3">
                  <dt className="font-display font-semibold wdth-95">{r.days}</dt>
                  <dd className="text-right font-semibold tabular-nums">{r.times}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-xs leading-relaxed text-ink/60">{HOURS_NOTE}</p>

            <address className="mt-10 grid gap-5 not-italic">
              <div className="flex gap-3">
                <MapPin className="mt-1 shrink-0 text-orange-deep" size={20} />
                <div>
                  <p className="font-display text-lg font-bold leading-tight wdth-100">{GYM.address.l1}</p>
                  <p className="text-ink/75">
                    {GYM.address.l2}
                    <br />
                    {GYM.address.l3}
                  </p>
                  <p className="mt-1 text-xs font-medium text-ink/55">Plus Code: {GYM.address.plusCode}</p>
                  <a href={GYM.mapsUrl} target="_blank" rel="noreferrer" className="btn btn-paper mt-4 h-11 px-4 text-sm">
                    Get directions on Google Maps
                    <ArrowRight size={16} strokeWidth={2.5} />
                  </a>
                </div>
              </div>
              <ul className="grid gap-2.5 text-[15px] sm:grid-cols-2">
                <li>
                  <a href={GYM.phoneHref} className="flex items-center gap-2.5 font-semibold hover:text-orange-deep">
                    <Phone size={17} className="text-orange-deep" /> {GYM.phone}
                  </a>
                </li>
                <li>
                  <a href={`https://wa.me/${GYM.whatsappNumber}`} target="_blank" rel="noreferrer" className="flex items-center gap-2.5 font-semibold hover:text-orange-deep">
                    <MessageCircle size={17} className="text-orange-deep" /> WhatsApp {GYM.whatsapp}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${GYM.email}`} className="flex items-center gap-2.5 font-semibold hover:text-orange-deep">
                    <Mail size={17} className="text-orange-deep" /> {GYM.email}
                  </a>
                </li>
                <li>
                  <a href={GYM.instagramUrl} target="_blank" rel="noreferrer" className="flex items-center gap-2.5 font-semibold hover:text-orange-deep">
                    <AtSign size={17} className="text-orange-deep" /> {GYM.instagram}
                  </a>
                </li>
                <li className="sm:col-span-2">
                  <a href={GYM.youtubeUrl} target="_blank" rel="noreferrer" className="flex items-center gap-2.5 font-semibold hover:text-orange-deep">
                    <Play size={17} className="text-orange-deep" /> YouTube {GYM.youtube}
                  </a>
                </li>
              </ul>
            </address>
          </div>

          <div className="min-w-0 lg:col-span-7">
            <div className="border-2 border-ink bg-paper p-5 sm:p-7">
              <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-ink/15 pb-4">
                <div>
                  <h3 className="font-display text-2xl font-bold leading-none wdth-106 sm:text-3xl">Services &amp; Facilities</h3>
                  <p className="mt-2 text-sm text-ink/65">Available fitness options, body care, and facilities.</p>
                </div>
                <span className="bg-orange px-2.5 py-1 font-display text-xs font-bold uppercase tracking-wider text-ink wdth-90">
                  Est. {GYM.since}
                </span>
              </div>

              <dl className="mt-6 grid gap-6 sm:grid-cols-2">
                {GYM.services.map((group) => (
                  <div key={group.category} className="border-l-4 border-ink/20 pl-4">
                    <dt className="font-display text-xs font-bold uppercase tracking-wider text-ink/55 wdth-85">{group.category}</dt>
                    <dd className="mt-1.5 font-display text-lg font-semibold leading-snug wdth-98">{group.items.join(" · ")}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-8 border-t border-ink/15 pt-5">
                <h4 className="font-display text-xs font-bold uppercase tracking-wider text-ink/55 wdth-85">Payment Modes</h4>
                <p className="mt-1.5 text-sm font-semibold text-ink/85">{GYM.payments.join(" · ")}</p>
              </div>
            </div>

            <div className="mt-8 grid gap-6 border-2 border-ink/15 bg-paper/60 p-5 sm:grid-cols-2 sm:p-6">
              <div>
                <h3 className="font-display text-lg font-bold wdth-102">Owner &amp; Socials</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/75">
                  Owned by <strong className="text-ink">{GYM.owner}</strong> ({GYM.ownerInstagram}). Follow updates on{" "}
                  <a href={GYM.instagramUrl} target="_blank" rel="noreferrer" className="font-semibold underline decoration-orange decoration-2 underline-offset-4">
                    Instagram
                  </a>{" "}
                  and{" "}
                  <a href={GYM.youtubeUrl} target="_blank" rel="noreferrer" className="font-semibold underline decoration-orange decoration-2 underline-offset-4">
                    YouTube
                  </a>
                  .
                </p>
              </div>
              <div>
                <h3 className="font-display text-lg font-bold wdth-102">Before you visit</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/75">
                  Membership fees, personal training packs, class timings, and gym rules are confirmed directly at reception or by calling{" "}
                  <a href={GYM.phoneHref} className="font-semibold underline decoration-orange decoration-2 underline-offset-4">
                    {GYM.phone}
                  </a>
                  .
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-20 border-t-2 border-ink pt-10">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-ink/55 wdth-85">
              Google Maps Reviews ({GYM.rating.score}★ · {GYM.rating.count} reviews)
            </h3>
            <a href={GYM.mapsUrl} target="_blank" rel="noreferrer" className="font-display text-xs font-bold uppercase tracking-wider underline decoration-orange decoration-2 underline-offset-4 wdth-90">
              View listing on Google Maps →
            </a>
          </div>
          <ul className="mt-6 grid gap-8 md:grid-cols-3 md:gap-0">
            {REVIEWS.map((r, i) => (
              <li
                key={r.name}
                className={`flex flex-col ${i > 0 ? "border-t border-ink/15 pt-8 md:border-l md:border-t-0 md:pl-8 md:pt-0" : ""} ${i < REVIEWS.length - 1 ? "md:pr-8" : ""}`}
              >
                <div className="relative flex flex-1 flex-col pl-9">
                  <span className="absolute left-0 top-0 font-display text-5xl font-black leading-none text-orange wdth-120" aria-hidden>
                    “
                  </span>
                  <div className="mb-2.5 flex items-center gap-1 text-orange-deep" aria-label={`${r.rating} out of 5 stars`}>
                    {Array.from({ length: r.rating }, (_, idx) => (
                      <Star key={idx} size={14} fill="currentColor" strokeWidth={0} />
                    ))}
                    <span className="ml-2 text-xs font-medium text-ink/50">{r.dateShown}</span>
                  </div>
                  <blockquote className="flex-1 font-display text-lg font-semibold leading-snug wdth-96">{r.text}</blockquote>
                  <div className="mt-5 border-t border-ink/10 pt-3">
                    <p className="text-sm font-semibold text-ink/80">{r.name}</p>
                    {r.ownerReply && (
                      <p className="mt-1.5 line-clamp-2 border-l-2 border-orange/60 pl-3 text-xs leading-relaxed text-ink/60" title={r.ownerReply}>
                        <strong className="text-ink/80">Owner reply:</strong> {r.ownerReply}
                      </p>
                    )}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
