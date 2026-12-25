// Facts used across the site. Keep these true: no invented numbers, dates or claims.

export const EMAIL = "hello@xride-labs.in";
export const REVVIE_URL = "https://revvie.xride-labs.in";
export const REVVIE_DOWNLOAD_URL = "https://revvie.xride-labs.in/download";

export function mailto(subject?: string, body?: string) {
  const params = new URLSearchParams();
  if (subject) params.set("subject", subject);
  if (body) params.set("body", body);
  // URLSearchParams encodes spaces as "+", which some mail apps keep literally.
  const query = params.toString().replace(/\+/g, "%20");
  return `mailto:${EMAIL}${query ? `?${query}` : ""}`;
}

export const revvieStatus =
  "In beta. The Android app is available now; Play Store and App Store releases are on the way.";

export const capabilities = [
  {
    name: "Group rides",
    text: "Plan the route, set the meeting point and see who is coming. Ride chat opens when the ride starts and archives itself when it ends.",
  },
  {
    name: "Live tracking",
    text: "The whole convoy on one map in real time, so nobody is left waiting at the wrong junction.",
  },
  {
    name: "Safety",
    text: "Fall and snatch detection, one-tap SOS, and your live location shared with the people you trust.",
  },
  {
    name: "Clubs",
    text: "Find clubs in your city, join one, or run your own with roles for captains and members.",
  },
  {
    name: "Events",
    text: "Host meetups and track days with ticket tiers and QR check-in at the gate.",
  },
  {
    name: "Expenses",
    text: "Log fuel, food and tolls once. Revvie splits the cost across the crew and keeps track of who has settled up.",
  },
  {
    name: "Marketplace",
    text: "Buy and sell parts and gear with riders whose clubs and ride history you can see.",
  },
  {
    name: "Co-pilot",
    text: "An AI assistant for bike specs, service schedules, fault diagnosis, buying advice and ride planning.",
  },
] as const;

export const beliefs = [
  {
    title: "Build what you use.",
    text: "We ride. Everything we ship starts as a problem we hit on our own rides.",
  },
  {
    title: "Every rider deserves a crew.",
    text: "The road can be lonely. Technology should bring riders together, not keep them staring at a phone.",
  },
  {
    title: "Ship, then learn.",
    text: "Plans and reports do not fix anything. We build it, ride with it, and fix what breaks.",
  },
  {
    title: "Care shows in the details.",
    text: "From the border on a screen to the note of a well-tuned engine, the small things are where care is visible.",
  },
  {
    title: "Working is not the same as finished.",
    text: "A product is done when it works and when it feels right in your hands. One without the other is a draft.",
  },
] as const;

export type Note = {
  slug: string;
  date: string;
  dateTime: string;
  kind: string;
  title: string;
  body: string[];
  update?: { date: string; dateTime: string; text: string };
};

export const notes: Note[] = [
  {
    slug: "we-are-building",
    date: "March 2025",
    dateTime: "2025-03",
    kind: "Announcement",
    title: "We are building Zoomies.",
    body: [
      "Zoomies is the first product under XRide Labs. The operating system for riders: track rides, find your clan, coordinate group rides, earn reputation on the road.",
      "We are in early development. If you want early access, write to us at hello@xride-labs.in.",
    ],
    update: {
      date: "December 2026",
      dateTime: "2026-12",
      text: "Zoomies is now called Revvie, and it is in beta. The Android app is available at revvie.xride-labs.in.",
    },
  },
  {
    slug: "why-xride-labs-exists",
    date: "January 2025",
    dateTime: "2025-01",
    kind: "From the founder",
    title: "Why XRide Labs exists.",
    body: [
      "Every time I went on a group ride I wished there was better software for it. So I decided to build it.",
      "XRide Labs is the umbrella for everything rider-first that we ship. This is day one.",
    ],
  },
];

export const contactTopics = [
  {
    id: "general",
    label: "General",
    subject: "Hello from the website",
    text: "Feedback, ideas, or a simple hello.",
  },
  {
    id: "support",
    label: "Revvie support",
    subject: "Support request",
    text: "Trouble with the app or your account.",
  },
  {
    id: "refund",
    label: "Refund request",
    subject: "Refund request",
    text: "Include your registered email and the order or transaction details.",
  },
  {
    id: "press",
    label: "Press and media",
    subject: "Press enquiry",
    text: "Interviews, stories and collaboration.",
  },
  {
    id: "partners",
    label: "Partnerships and investment",
    subject: "Partnership enquiry",
    text: "Clubs, brands, dealers and investors.",
  },
] as const;
