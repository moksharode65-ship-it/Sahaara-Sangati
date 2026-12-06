export type FieldNoteKind =
  | "Community"
  | "Celebration"
  | "Health"
  | "Awareness"
  | "Nutrition"
  | "Support";

export type FieldNote = {
  slug: string;
  kind: FieldNoteKind;
  date: string;
  dateTime?: string;
  title: string;
  summary: string;
  body: string[];
  image?: {
    src: string;
    alt: string;
    caption: string;
    aspect: string;
  };
  highlight?: string;
  source: {
    document: string;
    pages: string;
    href: string;
  };
};

/**
 * Verified notes from two public reports:
 *
 * 1. Community Development Program, Nallasopara — January 2023.
 * 2. Sahaara Sangati — Chandansar yearly report, 2022–23.
 *
 * Ordered newest first, where the source gives a date. Entries the report
 * records only by year follow the dated entries. Nothing here is a current
 * count, a live update or a quotation that is not in the source.
 */
export const FIELD_NOTES: FieldNote[] = [
  {
    slug: "women-safety-vasai",
    kind: "Community",
    date: "31 January 2023",
    dateTime: "2023-01-31",
    title: "A stakeholders’ meeting on women’s safety.",
    summary:
      "The team joined others working on women’s safety in Vasai, alongside the month’s life-skills sessions with adolescent girls.",
    body: [
      "On 31 January 2023, Sahaara Sangati took part in a women’s safety stakeholders’ meeting in Vasai. The meeting brought together people working on the issue across the region.",
      "It was one of several points of contact with women and girls that month, alongside life-skills sessions with adolescent girls in the community.",
    ],
    image: {
      src: "/images/field/women-safety.jpg",
      alt: "Participants seated at a women’s safety stakeholders’ meeting in Vasai",
      caption:
        "Women’s safety stakeholders’ meeting, Vasai, 31 January 2023.",
      aspect: "aspect-[16/9]",
    },
    source: {
      document: "Community Development Program, Nallasopara — January 2023",
      pages: "p. 8",
      href: "/documents/community-report-2023.pdf",
    },
  },
  {
    slug: "republic-day-chandansar",
    kind: "Celebration",
    date: "26 January 2023",
    dateTime: "2023-01-26",
    title: "Seventy-five children at Republic Day.",
    summary:
      "The Chandansar centre marked the day in batches, with teachers and volunteers.",
    body: [
      "Seventy-five children took part in the Republic Day programme at Chandansar with their teachers and volunteers. The report records that the children participated in batches.",
      "It was one of three celebrations recorded in the centre’s year, alongside Independence Day in August and Diwali later in the year.",
    ],
    image: {
      src: "/images/field/chandansar-republic-group.jpg",
      alt: "Children seated on mats with Indian flags at the Chandansar Republic Day programme",
      caption:
        "Republic Day at Chandansar, 26 January 2023. Seventy-five children took part in batches.",
      aspect: "aspect-[4/3]",
    },
    source: {
      document: "Chandansar yearly report, 2022–23",
      pages: "p. 10",
      href: "/documents/chandansar-report-2022-23.pdf",
    },
  },
  {
    slug: "makar-sankranti-kites",
    kind: "Celebration",
    date: "January 2023",
    title: "Kites for Makar Sankranti.",
    summary:
      "At Dumping Ground and Ekta Nagar, the children made paper kites for the festival.",
    body: [
      "The January 2023 Nallasopara report records Makar Sankranti celebrations at both balwadis: Dumping Ground and Ekta Nagar.",
      "The children made paper kites for the festival. The photographs show them holding the kites up together.",
    ],
    image: {
      src: "/images/field/kites.jpg",
      alt: "Children holding up coloured paper kites made for Makar Sankranti",
      caption: "Makar Sankranti kites made by the children, January 2023.",
      aspect: "aspect-[2/1]",
    },
    source: {
      document: "Community Development Program, Nallasopara — January 2023",
      pages: "pp. 6–7",
      href: "/documents/community-report-2023.pdf",
    },
  },
  {
    slug: "world-aids-day-virar",
    kind: "Awareness",
    date: "1 December 2022",
    dateTime: "2022-12-01",
    title: "An awareness rally for World AIDS Day.",
    summary:
      "The team walked through Virar and Nalasopara, and performed a street play.",
    body: [
      "On 1 December 2022, Sahaara Sangati held an awareness rally in Virar and Nalasopara for World AIDS Day. The team also performed a street play.",
      "The day sits within the organisation’s wider awareness work on health and HIV, alongside counselling and care for people living with HIV and affected families.",
    ],
    image: {
      src: "/images/field/chandansar-rally.jpg",
      alt: "Sahaara Sangati staff and volunteers walking in a World AIDS Day rally with a banner and red ribbons",
      caption:
        "World AIDS Day awareness rally, Virar and Nalasopara, 1 December 2022.",
      aspect: "aspect-[3/2]",
    },
    source: {
      document: "Chandansar yearly report, 2022–23",
      pages: "p. 13",
      href: "/documents/chandansar-report-2022-23.pdf",
    },
  },
  {
    slug: "ayushman-esahram-camp",
    kind: "Health",
    date: "2022–23",
    title: "Ninety-one Ayushman cards, thirty-two eShram cards.",
    summary:
      "A camp at Chandansar helped people apply for health entitlements and worker registration.",
    body: [
      "The centre held a camp to help people from the community apply for Ayushman cards and register for eShram cards. Ninety-one people were helped with Ayushman applications; thirty-two registered for eShram.",
      "The figures describe the 2022–23 year at Chandansar. They are not current counts and are not added to the organisation-wide totals.",
    ],
    image: {
      src: "/images/field/chandansar-health-camp.jpg",
      alt: "People seated at desks at the Chandansar health-entitlement camp",
      caption: "The Ayushman and eShram camp at Chandansar, 2022–23.",
      aspect: "aspect-[2/1]",
    },
    source: {
      document: "Chandansar yearly report, 2022–23",
      pages: "p. 6",
      href: "/documents/chandansar-report-2022-23.pdf",
    },
  },
  {
    slug: "parents-meetings-chandansar",
    kind: "Community",
    date: "2022–23",
    title: "Twenty-three parents, then thirty.",
    summary:
      "Two parents’ meetings at Chandansar, and counselling for parents and children.",
    body: [
      "Two parents’ meetings were held during the year. Twenty-three parents came to the first; thirty came to the second.",
      "The report records that parents were encouraged to support their children’s studies, and that they were happy the children were studying regularly instead of roaming. The social worker also counselled parents and children.",
      "Six girls from Chandansar attended a meeting for adolescent girls at Dahisar with Suchita Banerjee.",
    ],
    image: {
      src: "/images/field/chandansar-parents-meeting.jpg",
      alt: "Parents seated in rows at a Chandansar parents’ meeting",
      caption:
        "A parents’ meeting at Chandansar. Twenty-three parents came first; thirty came the next time.",
      aspect: "aspect-[2/1]",
    },
    source: {
      document: "Chandansar yearly report, 2022–23",
      pages: "pp. 7, 11–12",
      href: "/documents/chandansar-report-2022-23.pdf",
    },
  },
  {
    slug: "khichadi-jivdani-pada",
    kind: "Nutrition",
    date: "2022–23",
    title: "Khichadi for forty families in Jivdani Pada.",
    summary:
      "Rise Against Hunger supplied the packets; the team also surveyed the neighbourhood for a new preschool and study class.",
    body: [
      "Forty families in Jivdani Pada received khichadi packets through Rise Against Hunger. Jivdani Pada is a new area in Virar East.",
      "The team surveyed the neighbourhood during the year for a new preschool and study class. The report does not record a start date for the new classes.",
    ],
    image: {
      src: "/images/field/chandansar-khichdi.jpg",
      alt: "Women gathered around khichadi distribution packets in Jivdani Pada",
      caption:
        "Khichadi packets for forty families in Jivdani Pada, through Rise Against Hunger.",
      aspect: "aspect-[4/3]",
    },
    source: {
      document: "Chandansar yearly report, 2022–23",
      pages: "pp. 14–15",
      href: "/documents/chandansar-report-2022-23.pdf",
    },
  },
  {
    slug: "computer-donation-chandansar",
    kind: "Support",
    date: "2022–23",
    title: "A computer, and free classes to go with it.",
    summary:
      "Retired inspector Suresh Ingle donated a computer in memory of his late wife, Kamal. It made free computer-training classes possible.",
    body: [
      "Retired inspector Suresh Ingle donated a computer to the Chandansar centre.",
      "The donation made free computer-training classes possible. The report records the gift as being in memory of his late wife, Kamal Suresh Ingle.",
    ],
    highlight: "In memory of Kamal Suresh Ingle.",
    source: {
      document: "Chandansar yearly report, 2022–23",
      pages: "p. 8",
      href: "/documents/chandansar-report-2022-23.pdf",
    },
  },
];
