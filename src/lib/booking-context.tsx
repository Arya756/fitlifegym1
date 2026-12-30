import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { loadSavedBooking, type TrialConfirmation } from "./api";

export type Prefill = { serviceId?: string; classId?: string; planId?: string; day?: number; hour?: number };

type Ctx = {
  isOpen: boolean;
  prefill: Prefill;
  saved: TrialConfirmation | null;
  open: (p?: Prefill) => void;
  close: () => void;
  setSaved: (b: TrialConfirmation | null) => void;
};

const BookingCtx = createContext<Ctx | null>(null);

export function BookingProvider({ children }: { children: ReactNode }) {
  const [isOpen, setOpen] = useState(false);
  const [prefill, setPrefill] = useState<Prefill>({});
  const [saved, setSaved] = useState<TrialConfirmation | null>(() => loadSavedBooking());
  const open = useCallback((p: Prefill = {}) => {
    setPrefill(p);
    setOpen(true);
  }, []);
  const close = useCallback(() => setOpen(false), []);
  const value = useMemo(() => ({ isOpen, prefill, saved, open, close, setSaved }), [isOpen, prefill, saved, open, close]);
  return <BookingCtx.Provider value={value}>{children}</BookingCtx.Provider>;
}

export function useBooking() {
  const c = useContext(BookingCtx);
  if (!c) throw new Error("useBooking must be used inside <BookingProvider>");
  return c;
}
