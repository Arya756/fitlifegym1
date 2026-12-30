import { ArrowRight, ExternalLink } from "lucide-react";
import { useBooking } from "@/lib/booking-context";
import { GYM, PHOTOS } from "@/lib/data";

const TRAINING_CARDS = [
  {
    id: "owner",
    title: GYM.owner,
    subtitle: `Owner · ${GYM.ownerInstagram}`,
    tag: `Since ${GYM.since}`,
    body: "Founded A_Fitlife Gym in Begusarai in 2020. Active on YouTube (@Amanfitlife) and Instagram (@afitlifegym).",
    photo: PHOTOS.dim,
    tone: "cream" as const,
  },
  {
    id: "pt",
    title: "Get Your Own Trainer",
    subtitle: "Personal Training · 1-on-1 Coaching",
    tag: "1-on-1",
    body: "Dedicated personal training is offered as a listed service. Reviewers note trainers focus closely on paid personal-training clients.",
    photo: PHOTOS.rack,
    tone: "orange" as const,
  },
  {
    id: "crossfit-zumba",
    title: "Crossfit & Zumba",
    subtitle: "Fitness Options · Unisex",
    tag: "Options",
    body: "Both Crossfit and Zumba are listed under FitLife's fitness options alongside the main gym floor. Ask at the desk for current batch timings.",
    photo: PHOTOS.mats,
    tone: "peach" as const,
  },
  {
    id: "weight-sauna",
    title: "Weight Management & Sauna",
    subtitle: "Services & Body Care",
    tag: "Recovery",
    body: "Structured weight management support and an on-site sauna listed under body care.",
    photo: PHOTOS.stretch,
    tone: "cream" as const,
  },
];

const PANEL: Record<"cream" | "orange" | "peach", string> = {
  cream: "bg-cream text-ink",
  orange: "bg-orange text-ink",
  peach: "bg-peach text-ink",
};

export function Coaches() {
  const { open } = useBooking();

  return (
    <section id="coaches" className="scroll-mt-[var(--nav-h)] bg-ink text-cream">
      <div className="mx-auto max-w-[1500px] px-4 py-20 sm:px-6 md:py-28 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 className="font-display text-[clamp(2.6rem,5.5vw,5rem)] font-bold leading-[0.9] tracking-[-0.02em] wdth-106 lg:col-span-7">
            Leadership &amp; <span className="text-orange">training options.</span>
          </h2>
          <p className="max-w-[46ch] text-[17px] leading-relaxed text-cream/70 lg:col-span-5 lg:justify-self-end">
            No public trainer roster is published online. Here is the verified leadership and training services listed for {GYM.name}.
          </p>
        </div>

        <ul className="no-scrollbar -mx-4 mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:px-6 lg:mx-0 lg:grid lg:grid-cols-4 lg:gap-5 lg:overflow-visible lg:px-0">
          {TRAINING_CARDS.map((c, i) => (
            <li key={c.id} className={`w-[78vw] shrink-0 snap-start sm:w-[46vw] lg:w-auto ${i % 2 === 1 ? "lg:mt-12" : ""}`}>
              <article className="group relative aspect-[3/4] overflow-hidden bg-ink-2">
                <img src={c.photo} alt={`${c.title} (illustrative)`} className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]" loading="lazy" />
                <span className="absolute left-4 top-3 bg-ink/80 px-2.5 py-1 font-display text-xs font-bold uppercase tracking-wider text-cream wdth-95">
                  {c.tag}
                </span>

                <div className={`absolute inset-x-0 bottom-0 flex flex-col p-5 ${PANEL[c.tone]}`}>
                  <h3 className="font-display text-2xl font-bold leading-tight wdth-106">{c.title}</h3>
                  <p className="mt-1 font-display text-xs font-semibold uppercase tracking-wider opacity-75 wdth-90">{c.subtitle}</p>
                  <p className="mt-3 text-[14px] leading-snug">{c.body}</p>
                  {c.id === "owner" ? (
                    <a href={GYM.youtubeUrl} target="_blank" rel="noreferrer" className="btn btn-ink mt-4 h-11 px-4 text-sm">
                      YouTube {GYM.youtube}
                      <ExternalLink size={15} />
                    </a>
                  ) : (
                    <button type="button" onClick={() => open({ serviceId: c.id === "pt" ? "pt-weight" : c.id === "crossfit-zumba" ? "crossfit" : "gym" })} className="btn btn-ink mt-4 h-11 px-4 text-sm">
                      Ask about this
                      <ArrowRight size={16} strokeWidth={2.5} />
                    </button>
                  )}
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
