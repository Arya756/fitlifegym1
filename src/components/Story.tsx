import { useInView } from "@/lib/hooks";
import { GYM } from "@/lib/data";
import gymFloorImg from "@/assets/gym-floor.jpg";
import gymOwnerImg from "@/assets/gym-owner.jpg";

const FACTS = [
  { n: String(GYM.since), t: "established in Ratanpur, Begusarai (opening video Nov 2020)" },
  { n: `${GYM.rating.score}★`, t: `average rating across ${GYM.rating.count} Google Maps reviews` },
  { n: "Unisex", t: "Gym, Crossfit, Zumba, Weight Management & Personal Training" },
  { n: "Sauna", t: "listed body-care facility alongside wheelchair-accessible parking" },
];

const TAPE = [
  `${GYM.name}`,
  GYM.line,
  `Est. ${GYM.since} · Ratanpur, Begusarai`,
  `${GYM.rating.score}★ on Google Maps (${GYM.rating.count} reviews)`,
  "Gym · Crossfit · Zumba",
  "Weight Management · Get Your Own Trainer · Sauna",
  "UPI · Visa / Master Card / Rupay · Net Banking · Cash",
  "Mon–Sat 5:00 AM – 9:30 PM · Sunday Closed",
];

export function Story() {
  const { ref, seen } = useInView<HTMLDivElement>(0.35);
  const heavy = (delay: string) => ({
    fontVariationSettings: seen ? '"wdth" 104, "wght" 800' : '"wdth" 78, "wght" 220',
    transition: `font-variation-settings 1.1s cubic-bezier(.2,1,.3,1) ${delay}`,
  });

  return (
    <section className="bg-cream text-ink">
      <div className="mx-auto max-w-[1500px] px-4 pb-16 pt-20 sm:px-6 md:pb-24 md:pt-28 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div ref={ref} className="lg:col-span-7">
            <h2 className="font-display text-[clamp(2rem,4.8vw,4.5rem)] leading-[0.94] tracking-[-0.02em]">
              <span className="block" style={heavy("0s")}>
                {GYM.name}. Begusarai. {GYM.since}.
              </span>
              <span className="mt-3 block text-ink/55" style={heavy(".3s")}>
                {GYM.line}.
              </span>
            </h2>
            <div className="mt-8 grid gap-5 text-[15px] leading-relaxed text-ink/75 sm:mt-10 sm:grid-cols-2 sm:gap-10 sm:text-[17px]">
              <p>
                Founded by <strong className="text-ink">{GYM.owner}</strong> in 2020, {GYM.name} is a unisex gym on {GYM.address.l1}, {GYM.address.l2}.
                Reviewers on Google Maps highlight its spacious floor, modern equipment, and energetic atmosphere.
              </p>
              <p>
                Listed services include Gym, Crossfit, Zumba, Weight Management, Get Your Own Trainer, Sauna, and wheelchair-accessible car parking, with payments accepted via{" "}
                {GYM.payments.join(", ")}.
              </p>
            </div>
          </div>

          <div className="relative lg:col-span-5">
            <div className="relative ml-auto aspect-[4/5] w-[86%] overflow-hidden bg-stone sm:w-[78%] lg:w-[88%]">
              <img src={gymOwnerImg} alt="Training at A_Fitlife Gym in Begusarai" className="h-full w-full object-cover object-top" loading="lazy" />
            </div>
            <div className="absolute -bottom-8 left-0 aspect-[4/3] w-[58%] overflow-hidden border-[6px] border-cream bg-stone sm:w-[50%] lg:w-[56%]">
              <img src={gymFloorImg} alt="A_Fitlife Gym floor, barbell rack, and equipment" className="h-full w-full object-cover" loading="lazy" />
            </div>
            <div
              className="absolute -right-2 top-6 grid h-24 w-24 -rotate-6 place-items-center rounded-full bg-orange text-center font-display text-ink shadow-[4px_4px_0_0_#121212] sm:h-28 sm:w-28"
              aria-hidden
            >
              <span className="text-[11px] font-semibold uppercase leading-tight tracking-wider wdth-85">
                Est.
                <br />
                <span className="text-3xl font-black wdth-110">{GYM.since}</span>
                <br />
                Begusarai
              </span>
            </div>
          </div>
        </div>

        <dl className="mt-24 grid grid-cols-2 border-t-2 border-ink md:grid-cols-4">
          {FACTS.map((f, i) => (
            <div
              key={f.n}
              className={`flex flex-col justify-between py-7 md:py-9 ${
                i % 2 === 0 ? "border-r border-ink/15 pr-5" : "pl-5"
              } ${i < 2 ? "border-b border-ink/15 md:border-b-0" : ""} ${
                i > 0 ? "md:border-l md:border-ink/15 md:pl-8" : "md:pl-0"
              } ${i < 3 ? "md:border-r-0 md:pr-8" : "md:pr-0"}`}
            >
              <dd className="flex items-baseline gap-1.5 font-display text-3xl font-bold leading-none tracking-tight wdth-108 sm:text-5xl xl:text-[3.75rem]">
                {f.n === `${GYM.rating.score}★` ? (
                  <>
                    <span>{GYM.rating.score}</span>
                    <span className="text-[0.7em] text-orange-deep" aria-hidden>
                      ★
                    </span>
                  </>
                ) : (
                  f.n
                )}
              </dd>
              <dt className="mt-4 max-w-[24ch] text-sm leading-snug text-ink/60">{f.t}</dt>
            </div>
          ))}
        </dl>
      </div>

      <div className="overflow-hidden border-y-2 border-ink bg-orange text-ink" aria-hidden>
        <div className="flex w-max animate-tape whitespace-nowrap py-3 font-display text-base font-bold uppercase tracking-wide wdth-95 sm:text-lg">
          {[0, 1].map((rep) => (
            <span key={rep} className="flex">
              {TAPE.map((t) => (
                <span key={t} className="flex items-center gap-6 px-6">
                  {t}
                  <span className="h-2 w-2 rotate-45 bg-ink" />
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
