export type BranchId = "sm-north" | "antipolo";

export interface BranchInfo {
  id: BranchId;
  code: string;
  name: string;
  shortName: string;
  city: string;
  address: string;
  trackLengthMeters: number;
  turns: string;
  lapBenchmark: string;
  sessionMinutes: number;
  hoursSummary: string;
  hoursDetail: string[];
  mapsUrl: string;
  fullTrackWeekday: number;
  fullTrackWeekend: number;
  fullTrackDrivers: string;
  fullTrackSessionsPerHr: string;
  hasTwoSeater: boolean;
  hasSimCenter: boolean;
  weekdayPromoHours: string;
}

export const BRANCHES: Record<BranchId, BranchInfo> = {
  "sm-north": {
    id: "sm-north",
    code: "MNL-QC",
    name: "SM North EDSA",
    shortName: "SM North EDSA",
    city: "Quezon City",
    address: "3rd Floor, SM City North EDSA, Quezon City",
    trackLengthMeters: 315,
    turns: "13 high-G turns",
    lapBenchmark: "~35s pro lap",
    sessionMinutes: 7,
    hoursSummary: "Mon–Sun · 10:00 AM – 10:00 PM",
    hoursDetail: ["Monday – Sunday: 10:00 AM – 10:00 PM"],
    mapsUrl: "https://maps.google.com/?q=EKartRaceway+SM+North+EDSA+Quezon+City",
    fullTrackWeekday: 55000,
    fullTrackWeekend: 60000,
    fullTrackDrivers: "Recommended for 20+ drivers",
    fullTrackSessionsPerHr: "~60 ride sessions / hour",
    hasTwoSeater: true,
    hasSimCenter: true,
    weekdayPromoHours: "Mon–Thu, 10:00 AM – 2:00 PM (excl. holidays)",
  },
  antipolo: {
    id: "antipolo",
    code: "RIZ-ANT",
    name: "EastGate Antipolo",
    shortName: "Antipolo",
    city: "Antipolo, Rizal",
    address: "LRT2 EastGate Business Center, Antipolo",
    trackLengthMeters: 135,
    turns: "Technical indoor circuit",
    lapBenchmark: "7-min timed heat",
    sessionMinutes: 7,
    hoursSummary: "Tue–Fri 12PM–9PM · Sat–Sun 10AM–9PM",
    hoursDetail: [
      "Tuesday – Friday: 12:00 PM – 9:00 PM",
      "Saturday – Sunday & Holidays: 10:00 AM – 9:00 PM",
      "Monday: Closed (open for Holidays & Private Parties)",
    ],
    mapsUrl: "https://maps.google.com/?q=EastGate+Business+Center+Antipolo+EKartRaceway",
    fullTrackWeekday: 25000,
    fullTrackWeekend: 30000,
    fullTrackDrivers: "Recommended for 15+ drivers",
    fullTrackSessionsPerHr: "~50 ride sessions / hour",
    hasTwoSeater: false,
    hasSimCenter: false,
    weekdayPromoHours: "Tue–Thu, 12:00 PM – 2:00 PM (excl. holidays)",
  },
};

export type KartClassId = "adult" | "junior" | "two-seater";

export interface KartClass {
  id: KartClassId;
  name: string;
  tag: string;
  heightLimit: string;
  weightLimit: string;
  notes: string;
  prices: Record<BranchId, { 1: number; 2: number; 3: number } | null>;
}

export const KART_CLASSES: KartClass[] = [
  {
    id: "adult",
    name: "Adult BSR Electric Kart",
    tag: "Flagship",
    heightLimit: "Up to 6'4\"",
    weightLimit: "Up to 100 kg",
    notes: "High-torque electric racing kart with proprietary safety sensors and remote speed management.",
    prices: {
      "sm-north": { 1: 1200, 2: 2100, 3: 2600 },
      antipolo: { 1: 700, 2: 1300, 3: 1800 },
    },
  },
  {
    id: "junior",
    name: "Junior Electric Kart",
    tag: "Youth & First-Timers",
    heightLimit: "Up to 5'2\" (min ~4 ft)",
    weightLimit: "Up to 40 kg",
    notes: "Built for young racers starting around ages 4–5 who can reach the pedals and follow track stewards.",
    prices: {
      "sm-north": { 1: 800, 2: 1500, 3: 1900 },
      antipolo: { 1: 500, 2: 900, 3: 1200 },
    },
  },
  {
    id: "two-seater",
    name: "2-Seater Dual-Control Kart",
    tag: "SM North Exclusive",
    heightLimit: "Up to 6'4\"",
    weightLimit: "Combined up to 150 kg",
    notes: "Dual-controlled ride-along and teaching kart. Ideal for families and PWD guests. Controlling driver must present a valid driver's license or ride with our instructor.",
    prices: {
      "sm-north": { 1: 1500, 2: 2600, 3: 3250 },
      antipolo: null,
    },
  },
];

export const SIM_RATES = {
  adult: [
    { duration: "15 minutes", basePrice: 300 },
    { duration: "30 minutes", basePrice: 600 },
    { duration: "1 hour", basePrice: 800 },
  ],
  junior: [
    { duration: "15 minutes", basePrice: 200 },
    { duration: "30 minutes", basePrice: 400 },
    { duration: "1 hour", basePrice: 600 },
  ],
  motionAddOn: 300,
  titles: [
    "Assetto Corsa (Clark, Batangas & Tarlac local tracks)",
    "F1 23",
    "Dirt Rally / Road Rally 2",
    "Forza",
    "Project Cars",
    "iRacing (requires individual subscription)",
  ],
};

export const PROMOS = [
  {
    title: "Weekday Extended Track Time",
    badge: "+20% Ride Time",
    detail: "SM North: Mon–Thu 10:00 AM – 2:00 PM. Antipolo: Tue–Thu 12:00 PM – 2:00 PM (excl. holidays).",
  },
  {
    title: "Wednesday & Ladies Day",
    badge: "20% Off",
    detail: "20% off regular Adult and Junior Kart pricing every Wednesday.",
  },
  {
    title: "Birthday Celebrant Special",
    badge: "50% Off",
    detail: "50% off 1, 2, or 3-ride packages on your exact birthday. Valid ID or birth certificate required.",
  },
  {
    title: "Senior Citizen Rate",
    badge: "20% Off Everyday",
    detail: "20% off Adult Karts everyday for drivers 60 years young and above with valid ID or Senior Card.",
  },
  {
    title: "Driver Referral Program",
    badge: "10% Off",
    detail: "Earn 10% off your ride for each new paying referral you bring to the circuit.",
  },
];

export const ACADEMY_PROGRAMS = [
  {
    name: "Cadet Driving School (Beginners)",
    schedule: "Mon–Fri 10:00 AM & 1:00 PM · Sat 10:00 AM",
    includes: "Sit-down classroom instruction + 3 driving sessions. Starts around 4 years old. Custom times available for 3–10 drivers.",
    rates: [
      { label: "Junior Kart", price: "₱3,500" },
      { label: "Adult Kart", price: "₱4,500" },
      { label: "2-Seater Kart", price: "₱4,800" },
      { label: "Private 1-on-1 Add-on", price: "+₱1,000" },
    ],
  },
  {
    name: "Summer Training Program (Mar – Sep)",
    schedule: "Mon–Fri · 10:00 AM & 1:00 PM (Limited Seating)",
    includes: "Full cadet classes + 10 weekday practice sessions, free balaclava head sock, and 20% off race gear.",
    rates: [
      { label: "Junior Kart Promo", price: "₱8,500 (Reg. ₱9,500)" },
      { label: "Adult Kart Promo", price: "₱10,500 (Reg. ₱13,500)" },
    ],
  },
  {
    name: "Jr. Kart Racing Clinic",
    schedule: "Prepaid Reservation Required",
    includes: "3 practice sessions + sit-down coaching led by a certified instructor for regular experienced karters.",
    rates: [{ label: "All-Inclusive Rate", price: "₱4,500 / driver" }],
  },
  {
    name: "Yearly Track Membership",
    schedule: "Best Value for Regular Karters",
    includes: "Includes 3 free ride sessions, 1 pair black racing gloves, 1 head sock, and private invites to events & promos.",
    rates: [
      { label: "Junior Membership", price: "₱9,500 / year" },
      { label: "Adult Membership", price: "₱12,500 / year" },
    ],
  },
];

export const FAQS = [
  {
    q: "What should we wear to race?",
    a: "Arrive in regular shopping attire with closed-toe shoes or sneakers. Closed-toe Croc slippers are available to rent if you arrive in heels or flip-flops. Long hair must be tied up. Helmets and balaclavas (head socks) are included.",
  },
  {
    q: "Why are sessions 7 minutes long?",
    a: "SM North EDSA is a technical 315-meter multi-level circuit with 13 high-G turns, not a slow bumper-kart rink. Most experienced drivers are feeling the workout after 5 minutes pushing for a 35-second lap. Our 2-ride and 3-ride packages give you the best value for extra track time.",
  },
  {
    q: "What are the age, height, and weight limits?",
    a: "EKartRaceway is based on height and weight rather than strict age. Junior Karts fit up to 5'2\" and 40 kg (typically starting around 4–5 years old / 48\" who can reach pedals). Adult Karts fit up to 6'4\" and 100 kg. The 2-Seater Kart at SM North accommodates up to 150 kg combined.",
  },
  {
    q: "Do I still need to register on RaceFacer?",
    a: "Yes — drivers 16 and above can pre-register on RaceFacer so our electronic timing system records every lap, tracks your personal bests, and unlocks reward points and event invites. We link you directly to RaceFacer right after booking.",
  },
  {
    q: "How do payment and deposits work for reservations?",
    a: "You can pay by cash or credit card on-site, via GCash (0917-177-5361), or via BDO direct deposit to SHW Entertainment Inc. (Account #011338005375). With this booking system, your reservation reference is generated instantly so our team can confirm your slot right away.",
  },
  {
    q: "What are the track safety rules?",
    a: "We enforce respectful, non-contact racing. Speed unlocks progressively once drivers hit consistent safe lap times. Reckless driving, bumping, or ignoring stewards results in a black flag and immediate session termination without refund.",
  },
];

export const CONTACT = {
  phone: "(+63) 2 8735-1637",
  mobile: "0917-177-5361",
  email: "ekartraceway@gmail.com",
  bdoAccountName: "SHW Entertainment Inc.",
  bdoAccountNumber: "011338005375",
  racefacerUrl: "https://www.racefacer.com/en/register",
};

export function formatPHP(amount: number): string {
  return `₱${amount.toLocaleString("en-PH")}`;
}
