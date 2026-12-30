import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { BookingProvider, useBooking } from "@/lib/booking-context";
import { Nav, StatusDot } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Story } from "@/components/Story";
import { FirstMonth } from "@/components/FirstMonth";
import { Plans } from "@/components/Plans";
import { Timetable } from "@/components/Timetable";
import { Coaches } from "@/components/Coaches";
import { Visit } from "@/components/Visit";
import { FinalCta, Footer } from "@/components/Footer";
import { BookingDrawer } from "@/components/BookingDrawer";

/** Phone-only sticky bar that appears once the hero (which has its own CTA) has scrolled away. */
function MobileBar() {
  const { open, saved, isOpen } = useBooking();
  const [show, setShow] = useState(false);
  useEffect(() => {
    const hero = document.getElementById("top");
    if (!hero) return;
    const io = new IntersectionObserver(([e]) => setShow(!e.isIntersecting), { threshold: 0.05 });
    io.observe(hero);
    return () => io.disconnect();
  }, []);
  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-3 border-t-2 border-ink bg-cream px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 transition-transform duration-300 md:hidden ${
        show && !isOpen ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <StatusDot className="flex min-w-0 flex-wrap gap-x-2 gap-y-0 leading-tight" />
      <button type="button" onClick={() => open()} className="btn btn-orange h-11 shrink-0 px-4 text-sm">
        {saved ? "Your visit" : "Book a visit"}
        <ArrowRight size={16} strokeWidth={2.5} />
      </button>
    </div>
  );
}

export default function App() {
  return (
    <BookingProvider>
      <div className="overflow-x-clip">
        <Nav />
        <main>
          <Hero />
          <Story />
          <FirstMonth />
          <Plans />
          <Timetable />
          <Coaches />
          <Visit />
          <FinalCta />
        </main>
        <Footer />
      </div>
      <MobileBar />
      <BookingDrawer />
    </BookingProvider>
  );
}
