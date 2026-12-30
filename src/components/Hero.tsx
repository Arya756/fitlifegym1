import { ArrowRight } from "lucide-react";
import { BarbellLoader } from "@/components/ui/barbell-loader";
import { useBooking } from "@/lib/booking-context";
import { GYM } from "@/lib/data";

function HeroCta() {
  const { open, saved } = useBooking();
  return (
    <div className="flex max-w-[22rem] flex-col items-end gap-3 text-right">
      <p className="text-[15px] leading-snug" style={{ fontVariationSettings: '"wdth" 96, "wght" 540' }}>
        {saved ? "Your gym visit is noted. See you on Ratanpur Rd." : `${GYM.address.l1}, ${GYM.address.l2}. ${GYM.rating.score}★ (${GYM.rating.count} Google reviews).`}
      </p>
      <button
        type="button"
        onClick={() => open()}
        className="group flex h-14 items-center gap-3 rounded-full pl-7 pr-2 text-lg transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-current"
        style={{ background: "var(--bar-ink)", color: "var(--bar-bg)", fontVariationSettings: '"wdth" 104, "wght" 760', transition: "background-color .25s .08s, color .25s .08s" }}
      >
        {saved ? "See your visit" : "Book a visit"}
        <span
          className="grid h-10 w-10 place-items-center rounded-full transition-transform duration-200 group-hover:translate-x-0.5"
          style={{ background: "var(--bar-bg)", color: "var(--bar-ink)", transition: "background-color .25s .08s, color .25s .08s" }}
        >
          <ArrowRight size={20} strokeWidth={2.5} />
        </span>
      </button>
    </div>
  );
}

export function Hero() {
  return (
    <div id="top">
      <BarbellLoader
        autoPlay
        lines={["Eat clean", "& train dirty"]}
        tallLines={["Eat clean", "& train dirty"]}
        brand="A_FITLIFE"
        defaultLoad={[20, 25]}
        hint={
          <>
            {GYM.name} in Ratanpur, Begusarai · Est. {GYM.since}.{" "}
            <span className="opacity-70">Tap a plate to load the bar, drag it to spin, hold to lift.</span>
          </>
        }
        aside={<HeroCta />}
        onChange={(total) => {
          document.documentElement.style.setProperty("--load", String(Math.min(1, Math.max(0, (total - 20) / 230)).toFixed(3)));
        }}
      />
    </div>
  );
}
