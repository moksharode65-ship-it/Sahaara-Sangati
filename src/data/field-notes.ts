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
 * Verified notes from the Community Development Program, Nallasopara —
 * January 2023 report. Ordered newest first. Nothing here is a current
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
    source: {
      document: "Community Development Program, Nallasopara — January 2023",
      pages: "p. 8",
      href: "/documents/community-report-2023.pdf",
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
    source: {
      document: "Community Development Program, Nallasopara — January 2023",
      pages: "pp. 6–7",
      href: "/documents/community-report-2023.pdf",
    },
  },
];
