export const BANK_DETAILS = {
  accountName: "Sahaara Sangati",
  accountNumber: "5311569437",
  bank: "Kotak Mahindra Bank",
  ifsc: "KKBK0000957",
  branch: "Mumbai - 400001",
  qr: "/images/payment-qr.jpeg",
} as const;

export const ORG = {
  name: "Sahaara Sangati",
  strapline: "Supporting Communities. Empowering Lives.",
  email: "sahaarasangati@gmail.com",
  registration: "E-1038 (Palghar)",
  founded: 2012,
  tagline: "साथ संवरना सपने साकार करना",
  taglineEnglish: "We dream. We care. We share.",
  areas: ["Virar", "Vasai", "Nallasopara", "Naigaon"],
  socials: [
    {
      label: "Facebook",
      href: "https://www.facebook.com/people/Sahaara-Sangati/100077592638100/",
    },
    {
      label: "Instagram",
      href: "https://www.instagram.com/sahaara_sangati?igshid=YmMyMTA2M2Y%3D",
    },
    {
      label: "YouTube",
      href: "https://www.youtube.com/channel/UCGp3QNReCsv_RimtPnMc0Iw/",
    },
  ],
} as const;

/**
 * Canonical base for metadata, social previews and structured data.
 *
 * 1. NEXT_PUBLIC_SITE_URL wins, for preview or alternate domains.
 * 2. Production builds use the custom domain sahaarasangati.org.
 * 3. Local development falls back to localhost.
 */
const PRODUCTION_SITE_URL = "https://sahaarasangati.org";
const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
const fallbackSiteUrl =
  process.env.NODE_ENV === "development"
    ? "http://localhost:3000"
    : PRODUCTION_SITE_URL;

export const SITE_URL = (configuredSiteUrl || fallbackSiteUrl).replace(
  /\/+$/,
  "",
);

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/programs", label: "Programs" },
  { href: "/impact", label: "Impact" },
  { href: "/news", label: "News" },
  { href: "/get-involved", label: "Get involved" },
  { href: "/board", label: "Board" },
  { href: "/contact", label: "Contact" },
] as const;

export type Program = {
  slug: string;
  number: string;
  name: string;
  subtitle: string;
  location: string;
  description: string;
  points: string[];
  image?: {
    src: string;
    alt: string;
    caption: string;
    aspect?: string;
  };
};

export const PROGRAMS: Program[] = [
  {
    slug: "gaurav",
    number: "01",
    name: "Sahaara Gaurav",
    subtitle: "HIV care and counselling",
    location: "Vasai–Virar region",
    description:
      "Dedicated care for people living with HIV and affected families, working to reduce stigma, isolation and the poverty that follows a diagnosis.",
    points: [
      "HIV counselling",
      "Medical and emotional support",
      "Monthly ration assistance",
      "Family rehabilitation",
      "Around 100+ people living with HIV supported",
    ],
  },
  {
    slug: "jagruti",
    number: "02",
    name: "Sahaara Jagruti",
    subtitle: "Awareness programmes",
    location: "Various communities",
    description:
      "Programmes that spread vital awareness on health, rights and the social issues that shape daily life.",
    points: [
      "Health and HIV awareness",
      "Social issues",
      "Women's rights",
      "Community awareness",
      "Youth development",
    ],
    image: {
      src: "/images/field/awareness.jpg",
      alt: "A Sahaara Sangati volunteer addressing a large community gathering in a hall",
      caption:
        "A community awareness gathering addressed by a Sahaara Sangati volunteer.",
      aspect: "aspect-[4/3]",
    },
  },
];

export const FIELD_RECORD = [
  {
    number: "01",
    title: "Balwadi sessions",
    description:
      "Daily learning and play at Dumping Ground and Ekta Nagar, with children seated on mats beside their homes.",
  },
  {
    number: "02",
    title: "Life-skills sessions",
    description:
      "Sessions with adolescent girls on health, safety, confidence and the decisions that shape their next few years.",
  },
  {
    number: "03",
    title: "Makar Sankranti",
    description:
      "Kites made and flown with the children, a celebration that belongs to the community's own calendar.",
  },
  {
    number: "04",
    title: "Women's safety meeting",
    description:
      "A stakeholders' meeting in Vasai on 31 January 2023, bringing together people working on women's safety in the region.",
  },
  {
    number: "05",
    title: "Republic Day",
    description:
      "Flag hoisting and a children's programme, with families from the communities Sahaara Sangati works alongside.",
  },
  {
    number: "06",
    title: "Grocery support",
    description:
      "Monthly ration distribution for families in crisis, including distributions supported by Rise Against Hunger India and Seven Islands Shipping Company.",
  },
  {
    number: "07",
    title: "Gujarat mission",
    description:
      "The team travelled to Gujarat from 5 to 8 January 2023 to visit and support communities outside the Vasai–Virar region.",
  },
];
