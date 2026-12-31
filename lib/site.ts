export type Product = {
  n: string;
  group: string;
  slug: string;
  name: string;
  line: string;
};

export type CompanyLink = {
  name: string;
  line: string;
  href: string;
  external?: boolean;
};

export const products: Product[] = [
  {
    n: "01",
    group: "PARKS",
    slug: "parks",
    name: "Parks and Terminals",
    line: "Ticketing, payment and records for a park or terminal, end to end.",
  },
  {
    n: "02",
    group: "CAMPUSES",
    slug: "campus",
    name: "Campus Commute",
    line: "Shuttles timed around lectures, with no cash at the stop.",
  },
  {
    n: "03",
    group: "SCHOOLS",
    slug: "school",
    name: "School Run",
    line: "Scheduled school buses, with trip records the school and parents can see.",
  },
  {
    n: "04",
    group: "COMPANIES",
    slug: "staff",
    name: "Staff Bus Solution",
    line: "Scheduled staff buses, with a clear record of every trip and its cost.",
  },
  {
    n: "05",
    group: "RIDERS",
    slug: "rideshare",
    name: "Ride Share",
    line: "Schedule the daily commute, pay cashless, earn points toward free rides.",
  },
  {
    n: "06",
    group: "CITIES",
    slug: "interstate",
    name: "Interstate Travel",
    line: "Book seats between cities ahead, pay cashless, see every booking.",
  },
];

export const companyLinks: CompanyLink[] = [
  {
    name: "About us",
    line: "Who we are, where we operate and the team behind Treepz.",
    href: "/about",
  },
  // {
  //   name: "Careers",
  //   line: "Open roles across our teams.",
  //   href: "https://treepz.notion.site/Open-Positions-at-Treepz-Global-1cf36abc474280d7ac3ee66442ac824b",
  //   external: true,
  // },
  {
    name: "Blog",
    line: "Stories from the parks, campuses and roads we move.",
    href: "/blog?cat=blog",
  },
  {
    name: "Newsroom",
    line: "Announcements and Treepz in the press.",
    href: "/blog?cat=newsroom",
  },
];

export const socialLinks = [
  { name: "LinkedIn", href: "https://www.linkedin.com/company/treepz" },
  { name: "Instagram", href: "https://www.instagram.com/treepz" },
  { name: "X", href: "https://x.com/treepz" },
];
