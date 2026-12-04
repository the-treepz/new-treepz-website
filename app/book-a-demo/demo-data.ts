import { products } from "@/lib/site";

export type DemoField = {
  key: string;
  label: string;
  type: string;
  placeholder: string;
  required?: boolean;
  maxLength?: number;
};

type DemoDetails = {
  alt: string;
  pitch: string;
  points: string[];
  fields: DemoField[];
  notesPlaceholder: string;
  demoTitle: string;
  steps: { title: string; description: string }[];
};

const details: Record<string, DemoDetails> = {
  parks: {
    alt: "Commuters tapping cards at gates in a modern Lagos bus terminal at golden hour",
    pitch:
      "Ticketing, cashless payment and trip records for your whole park or terminal — from the gate to the back office.",
    points: ["Ticket kiosks and tap-card gates", "Every departure recorded by bay", "Live earnings per bus and per route"],
    fields: [
      { key: "org", label: "Park or terminal name", type: "text", placeholder: "e.g. CMS Terminal", required: true, maxLength: 120 },
      { key: "location", label: "Location", type: "text", placeholder: "e.g. Lagos Island", required: true, maxLength: 120 },
      { key: "buses", label: "Buses operating", type: "number", placeholder: "e.g. 120", required: true, maxLength: 2 },
      { key: "departures", label: "Daily departures", type: "number", placeholder: "e.g. 400", required: true, maxLength: 2 },
    ],
    notesPlaceholder: "e.g. We run 3 terminals and want to start with one",
    demoTitle: "See a day at your park, run on Treepz.",
    steps: [
      { title: "Gate to bus", description: "How riders buy tickets and tap on, and how each departure gets logged by bay." },
      { title: "Park dashboard", description: "Trips, passengers and cashless fares, live, by bus and route." },
      { title: "Your rollout", description: "Hardware, staff training and a go-live plan sized to your park." },
    ],
  },
  campus: {
    alt: "A white campus shuttle on a university loop road with students walking",
    pitch: "Shuttles timed around lectures, with cashless fares and no cash at the stop.",
    points: ["Timetables built around lectures", "Cashless fares by app, wallet or transfer", "Ridership by stop and hour"],
    fields: [
      { key: "org", label: "Institution", type: "text", placeholder: "e.g. University of Lagos", required: true, maxLength: 120 },
      { key: "students", label: "Students", type: "number", placeholder: "e.g. 40000", maxLength: 10 },
      { key: "buses", label: "Shuttles", type: "number", placeholder: "e.g. 25", maxLength: 2 },
      { key: "routes", label: "Campus routes", type: "number", placeholder: "e.g. 6", maxLength: 2 },
    ],
    notesPlaceholder: "e.g. Peak times are 7–9am and 4–6pm",
    demoTitle: "See your campus loop, timed to the lecture bell.",
    steps: [
      { title: "Booking and payment", description: "How students and staff book a seat and pay by app, wallet or transfer — no cash at the stop." },
      { title: "Schedules", description: "Shuttle timetables that follow lecture blocks and exam periods." },
      { title: "Insight", description: "Ridership by stop and hour, so you add buses where the queues are." },
    ],
  },
  school: {
    alt: "Pupils boarding a yellow and white school bus at a school gate in the morning",
    pitch: "Scheduled school buses, with trip records the school and parents can see.",
    points: ["Planned routes and pick-up times", "Every trip recorded for the school", "Parents see when the bus leaves"],
    fields: [
      { key: "org", label: "School name", type: "text", placeholder: "e.g. Grange School", required: true, maxLength: 120 },
      { key: "pupils", label: "Pupils who ride", type: "number", placeholder: "e.g. 350", required: true, maxLength: 3 },
      { key: "buses", label: "School buses", type: "number", placeholder: "e.g. 8", required: true, maxLength: 2 },
      { key: "areas", label: "Pick-up areas", type: "text", placeholder: "e.g. Ikoyi, Lekki", required: true, maxLength: 120 },
    ],
    notesPlaceholder: "e.g. We use a third-party bus vendor today",
    demoTitle: "See the school run from first pick-up to the school gate.",
    steps: [
      { title: "Routes", description: "How pick-up routes and times are planned and shared." },
      { title: "Trip records", description: "Every run recorded — who rode, when it left, when it arrived." },
      { title: "Parents and school", description: "What parents and the school office can see, and when." },
    ],
  },
  staff: {
    alt: "Staff stepping off white buses at a glass office tower in Lagos",
    pitch: "Scheduled staff buses, with a clear record of every trip and its cost.",
    points: ["Scheduled routes for every shift", "Staff check in on board", "Cost per trip and per rider"],
    fields: [
      { key: "org", label: "Company", type: "text", placeholder: "e.g. Acme Nigeria Ltd", required: true, maxLength: 120 },
      { key: "staff", label: "Staff who ride", type: "number", placeholder: "e.g. 600", required: true, maxLength: 3 },
      { key: "buses", label: "Buses", type: "number", placeholder: "e.g. 12", required: true, maxLength: 2 },
      { key: "sites", label: "Office locations", type: "text", placeholder: "e.g. VI, Ikeja", required: true, maxLength: 120 },
    ],
    notesPlaceholder: "e.g. We run two shifts and outsource buses today",
    demoTitle: "See your staff commute, costed trip by trip.",
    steps: [
      { title: "Routes and shifts", description: "How routes are set for each shift and office." },
      { title: "On board", description: "How staff check in, and how no-shows and headcounts are tracked." },
      { title: "Cost reports", description: "Cost per trip and per rider, ready for HR and finance." },
    ],
  },
  rideshare: {
    alt: "Commuters waiting as a white minibus pulls up on a Lagos expressway at sunrise",
    pitch: "Scheduled daily commutes for riders, paid cashless, with points toward free rides.",
    points: ["Riders book their seat ahead", "Cashless fares, every one recorded", "Loyalty points that bring riders back"],
    fields: [
      { key: "org", label: "Company or fleet name", type: "text", placeholder: "e.g. Lekki Shuttles", required: true, maxLength: 120 },
      { key: "buses", label: "Vehicles", type: "number", placeholder: "e.g. 30", required: true, maxLength: 2 },
      { key: "routes", label: "Routes", type: "number", placeholder: "e.g. 5", required: true, maxLength: 2 },
      { key: "riders", label: "Daily riders", type: "number", placeholder: "e.g. 900", required: true, maxLength: 3 },
    ],
    notesPlaceholder: "e.g. Mostly Lekki to VI in the morning",
    demoTitle: "See how riders book, pay and come back.",
    steps: [
      { title: "Booking", description: "How riders schedule their commute and hold a seat." },
      { title: "Payment", description: "Card, wallet and transfer — and the record every fare leaves." },
      { title: "Loyalty", description: "How points and free rides keep riders on your routes." },
    ],
  },
  interstate: {
    alt: "A white intercity coach on an open Nigerian highway at golden hour",
    pitch: "Seats booked between cities ahead of time, paid cashless, with every booking on record.",
    points: ["Advance seat booking", "Cashless fares at booking", "Manifest and records for every trip"],
    fields: [
      { key: "org", label: "Operator name", type: "text", placeholder: "e.g. Southwest Coaches", required: true, maxLength: 120 },
      { key: "buses", label: "Coaches", type: "number", placeholder: "e.g. 40", required: true, maxLength: 2 },
      { key: "cities", label: "Cities served", type: "text", placeholder: "e.g. Lagos, Abuja, Benin", required: true, maxLength: 120 },
      { key: "departures", label: "Weekly departures", type: "number", placeholder: "e.g. 120", required: true, maxLength: 2 },
    ],
    notesPlaceholder: "e.g. We sell most seats at the terminal today",
    demoTitle: "See a full interstate trip, from booking to arrival.",
    steps: [
      { title: "Booking", description: "How passengers find a departure and book a seat ahead." },
      { title: "Manifest", description: "The passenger list and seat map for every coach, before it leaves." },
      { title: "Records", description: "Every booking and fare recorded, by route and departure." },
    ],
  },
};

export const demoProducts = products.map((product) => ({
  ...product,
  ...details[product.slug],
}));

export type DemoProduct = (typeof demoProducts)[number];
