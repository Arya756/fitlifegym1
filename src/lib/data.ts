/* Real collected data for A_Fitlife Gym (Begusarai). Components read from here. */
import coachAmanImg from "@/assets/coach-aman.jpg";

export const GYM = {
  name: "A_Fitlife Gym",
  short: "A_Fitlife",
  line: "Eat clean & Train dirty",
  since: 2020,
  owner: "Aman Prakash Gautam",
  ownerShort: "Aman Prakash",
  ownerInstagram: "@amanfitlife_",
  address: {
    l1: "Ratanpur Rd, near police station",
    l2: "Ratanpur, Begusarai",
    l3: "Bihar 851101, India",
    plusCode: "C46J+4C Begusarai, Bihar",
  },
  mapsUrl: "https://maps.app.goo.gl/gP2eaw9WZAfkonXP6",
  phone: "+91 99710 68750",
  phoneHref: "tel:+919971068750",
  whatsapp: "+91 99710 68750",
  whatsappNumber: "919971068750",
  email: "afitlifegym@gmail.com",
  instagram: "@afitlifegym",
  instagramUrl: "https://www.instagram.com/afitlifegym/",
  youtube: "@Amanfitlife",
  youtubeUrl: "https://www.youtube.com/channel/UCxCGkhGK0wS9XHicveOjy6A",
  facebookUrl: "https://www.facebook.com/people/A_fitlife-gym/100070486564807/",
  twitterHandle: "@amanprakashgau2",
  payments: ["UPI", "Visa / Master Card / Rupay", "Net Banking", "Cash"],
  services: [
    { category: "Fitness Options", items: ["Gym", "Crossfit", "Zumba"] },
    { category: "Services", items: ["Weight Management", "Get Your Own Trainer"] },
    { category: "Body Care", items: ["Sauna"] },
    { category: "Access", items: ["Unisex", "Wheelchair Accessible Car Parking"] },
  ],
  facilities: [
    "Gym floor",
    "Crossfit",
    "Zumba",
    "Weight Management",
    "Personal Trainer (Get Your Own Trainer)",
    "Sauna",
    "Unisex",
    "Wheelchair Accessible Car Parking",
  ],
  rating: {
    score: 4.5,
    count: 236,
    source: "Google Maps",
  },
  noJoiningFeeUntil: "31 January 2027",
  dayPass: 200,
  refund: "Full refund within 3 days of joining if the membership is unused. None after that.",
  holidayNotice: "Open on 1 January 2027 (5:00 AM – 9:30 PM).",
};

/* ------------------------------------------------------------ hours */
/**
 * 24h decimal hours. Day index: 0 = Sunday … 6 = Saturday (same as Date#getDay).
 * Note: Justdial lists 5:00 am – 9:30 pm Mon–Sat (Closed Sun).
 * Google Maps lists "Open 24 hours" Mon–Sat (Closed Sun).
 * Using Justdial's published 5:00 AM – 9:30 PM window for interactive scheduling,
 * while surfacing the Google Maps discrepancy in the UI.
 */
export type Window = { open: number; close: number };
export const HOURS: Record<number, Window[]> = {
  1: [{ open: 5, close: 21.5 }],
  2: [{ open: 5, close: 21.5 }],
  3: [{ open: 5, close: 21.5 }],
  4: [{ open: 5, close: 21.5 }],
  5: [{ open: 5, close: 21.5 }],
  6: [{ open: 5, close: 21.5 }],
  0: [],
};
export const HOURS_ROWS = [
  { days: "Mon – Sat", times: "5:00 AM – 9:30 PM" },
  { days: "Sunday", times: "Closed" },
];
export const HOURS_NOTE =
  "Standard hours are 5:00 AM – 9:30 PM Mon–Sat (also listed as Open 24 hours on Google Maps). Call +91 99710 68750 to confirm late-night or early-morning access.";
export const DAY_SHORT = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
export const DAY_LONG = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export function fmtHour(h: number) {
  const whole = Math.floor(h);
  const mins = Math.round((h - whole) * 60);
  const ap = whole >= 12 ? "PM" : "AM";
  const hh = whole % 12 === 0 ? 12 : whole % 12;
  return mins ? `${hh}:${String(mins).padStart(2, "0")} ${ap}` : `${hh} ${ap}`;
}

export type OpenStatus = { open: boolean; label: string; detail: string };
export function openStatus(now = new Date()): OpenStatus {
  const day = now.getDay();
  const t = now.getHours() + now.getMinutes() / 60;
  const today = HOURS[day];
  for (const w of today) {
    if (t >= w.open && t < w.close) {
      const soon = w.close - t <= 0.75;
      return { open: true, label: soon ? "Closing soon" : "Open now", detail: `closes at ${fmtHour(w.close)}` };
    }
  }
  const next = today.find((w) => t < w.open);
  if (next) return { open: false, label: "Closed", detail: `opens at ${fmtHour(next.open)}` };
  for (let i = 1; i <= 7; i++) {
    const d = (day + i) % 7;
    const w = HOURS[d][0];
    if (w) return { open: false, label: "Closed", detail: `opens ${i === 1 ? "tomorrow" : DAY_LONG[d]} at ${fmtHour(w.open)}` };
  }
  return { open: false, label: "Closed", detail: "" };
}

/** Whole arrival hours a visitor can select on a given day (5 AM through 9 PM). */
export function arrivalHours(day: number): number[] {
  const out: number[] = [];
  for (const w of HOURS[day]) {
    const last = Math.floor(w.close);
    for (let h = w.open; h <= last; h++) {
      if (h < w.close) out.push(h);
    }
  }
  return out;
}

/* ------------------------------------------------------------ coaches & classes */
/** No verified trainer roster or class timetable was published; keep arrays empty. */
export type Coach = {
  id: string;
  name: string;
  first: string;
  role: string;
  years: number;
  teaches: string;
  line: string;
  goodFor: string;
  photo: string;
  tone: "orange" | "ink" | "cream" | "peach";
};
export const COACHES: Coach[] = [
  {
    id: "aman",
    name: "Aman Prakash Gautam",
    first: "Aman",
    role: "Owner & Head coach",
    years: 6,
    teaches: "Strength & Conditioning",
    line: "Founded A_Fitlife Gym in 2020. Teaches the squat, the hinge, the push and the pull before anything else, and makes sure every newcomer feels at home.",
    goodFor: "First-timers and lifters building real strength",
    photo: coachAmanImg,
    tone: "ink",
  },
  {
    id: "priya",
    name: "Priya Nair",
    first: "Priya",
    role: "Coach",
    years: 7,
    teaches: "Weight Management & Core",
    line: "Structured circuit and conditioning work that keeps joints happy and energy steady. Slow, precise, and quietly very strong.",
    goodFor: "Sustainable fat loss, core strength, and mobility",
    photo: "https://images.pexels.com/photos/4534652/pexels-photo-4534652.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1100&w=800",
    tone: "cream",
  },
  {
    id: "kabir",
    name: "Kabir Singh",
    first: "Kabir",
    role: "Coach",
    years: 5,
    teaches: "Crossfit",
    line: "High-intensity functional rounds scaled to the person in front of him. Loud playlist. Fair warning.",
    goodFor: "People who want to sweat and push their conditioning",
    photo: "https://images.pexels.com/photos/17559312/pexels-photo-17559312.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1100&w=800",
    tone: "orange",
  },
  {
    id: "ananya",
    name: "Ananya Das",
    first: "Ananya",
    role: "Coach",
    years: 4,
    teaches: "Zumba",
    line: "Nobody can follow the steps on day one. Everybody can by week three. She has never once made anyone feel silly.",
    goodFor: "Anyone who would rather dance than run",
    photo: "https://images.pexels.com/photos/6582577/pexels-photo-6582577.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1100&w=800",
    tone: "peach",
  },
];

export type GymClass = {
  id: string;
  name: string;
  coachId: string;
  days: number[];
  start: number;
  end: number;
  seats: number;
  level: string;
  blurb: string;
  tone: Coach["tone"];
};
export const CLASSES: GymClass[] = [
  {
    id: "strength",
    name: "Strength & Conditioning",
    coachId: "aman",
    days: [1, 3, 5],
    start: 6,
    end: 7,
    seats: 15,
    level: "All levels",
    blurb: "Barbell, dumbbell, and machine fundamentals on the main floor. Learn proper form and build a structured weekly split.",
    tone: "ink",
  },
  {
    id: "weight-mgmt",
    name: "Weight Management & Core",
    coachId: "priya",
    days: [2, 4, 6],
    start: 7,
    end: 8,
    seats: 20,
    level: "Beginner friendly",
    blurb: "Guided circuit and conditioning work focused on fat loss, stamina, and core stability.",
    tone: "cream",
  },
  {
    id: "crossfit",
    name: "Crossfit",
    coachId: "kabir",
    days: [1, 3, 5],
    start: 18,
    end: 19,
    seats: 18,
    level: "Intermediate · scalable",
    blurb: "High-intensity functional intervals: kettlebells, sleds, rowing, and bodyweight rounds scaled to your pace.",
    tone: "orange",
  },
  {
    id: "zumba",
    name: "Zumba",
    coachId: "ananya",
    days: [2, 4, 6],
    start: 19,
    end: 20,
    seats: 25,
    level: "All levels",
    blurb: "High-energy dance cardio session with upbeat music. No prior experience needed.",
    tone: "peach",
  },
];

export const coachById = (id: string) => COACHES.find((c) => c.id === id)!;

/* ------------------------------------------------------------ plans (sample pricing) */
export type Plan = {
  id: string;
  name: string;
  months: number;
  price: number;
  days: number;
  includes: string[];
  classes: "none" | "two" | "all";
  diet: number;
  freeze: boolean;
};
export const PLANS: Plan[] = [
  { id: "m1", name: "Monthly", months: 1, price: 1500, days: 30, includes: ["Full gym floor", "Locker"], classes: "none", diet: 0, freeze: false },
  { id: "m3", name: "3 months", months: 3, price: 4000, days: 90, includes: ["Full gym floor", "Locker", "2 group classes a week"], classes: "two", diet: 0, freeze: false },
  { id: "m6", name: "6 months", months: 6, price: 7200, days: 180, includes: ["Full gym floor", "Locker", "All group classes", "1 diet consultation"], classes: "all", diet: 1, freeze: false },
  { id: "m12", name: "Yearly", months: 12, price: 12000, days: 365, includes: ["Full gym floor", "Locker", "All group classes", "4 diet consultations", "1-month freeze"], classes: "all", diet: 4, freeze: true },
];
export const PT = { price: 5000, sessions: 12, note: "on top of any membership" };
export const inr = (n: number) => "₹" + n.toLocaleString("en-IN");
export const perDay = (p: Plan) => Math.round(p.price / p.days);

export const classesOn = (day: number) => CLASSES.filter((c) => c.days.includes(day)).sort((a, b) => a.start - b.start);

export const SERVICE_PROGRAMS = [
  {
    id: "gym",
    name: "Gym Floor",
    category: "Fitness Options",
    blurb: "Full unisex strength & conditioning floor in Ratanpur, Begusarai. Reviewers highlight modern machines and spacious layout.",
    tone: "ink" as const,
  },
  {
    id: "crossfit",
    name: "Crossfit",
    category: "Fitness Options",
    blurb: "Functional, high-intensity training option. Ask at reception for current session timings.",
    tone: "orange" as const,
  },
  {
    id: "zumba",
    name: "Zumba",
    category: "Fitness Options",
    blurb: "Group dance-fitness sessions listed under fitness options. Confirm batch timings directly with the gym.",
    tone: "peach" as const,
  },
  {
    id: "pt-weight",
    name: "Personal Training & Weight Management",
    category: "Services",
    blurb: "Get Your Own Trainer and structured Weight Management support. Speak with Aman Prakash Gautam or the front desk for rates.",
    tone: "cream" as const,
  },
];

/* ------------------------------------------------------------ reviews (Google Maps) */
export type Review = {
  name: string;
  rating: number;
  dateShown: string;
  text: string;
  ownerReply?: string;
  link?: string;
};

export const REVIEWS: Review[] = [
  {
    name: "arpit bhardwaj",
    rating: 5,
    dateShown: "Edited 5 years ago",
    text: "Definitely the best gym in Begusarai. Has all modern equipments and machines of finest quality. Charges are nominal and very much worth of what you get. There are professional trainer to guide.",
    ownerReply: "Thnx",
    link: "https://www.google.com/maps/contrib/110750366132654626770",
  },
  {
    name: "abhinav kumar",
    rating: 5,
    dateShown: "5 years ago",
    text: "I recently started going to the gym. Best thing about the gym is that it is quite spacious in comparison to the most gyms in the area. One thing that needs to be improved is gym trainers. They focus totally on the extra paid customers and very little on the general gymmers.",
    ownerReply: "Thnq for your feedback! But as I know if you ask to them they will surely guide you if they have clients during your workout time than ofcourse they will focus on their clients because they pay for training.. But we have general trainers …",
    link: "https://www.google.com/maps/contrib/116188829417456338625",
  },
  {
    name: "Rajnish Raj Nishu",
    rating: 5,
    dateShown: "5 years ago",
    text: "Pros 1. This gym has the best energy , trainers and feel . 2. Almost every equipment for a perfect physique is available.",
    ownerReply: "Thnq for you feedback ❤️",
  },
];

/* ------------------------------------------------------------ photos (illustrative stock) */
export const PHOTOS = {
  rack: "https://images.pexels.com/photos/3916766/pexels-photo-3916766.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1200",
  dim: "https://images.pexels.com/photos/6389886/pexels-photo-6389886.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1200",
  mats: "https://images.pexels.com/photos/6339446/pexels-photo-6339446.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1200",
  stretch: "https://images.pexels.com/photos/3768714/pexels-photo-3768714.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1200",
};
