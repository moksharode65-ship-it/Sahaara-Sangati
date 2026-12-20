export type ProgramContent = {
  standfirst: string;
  need: string[];
  work: Array<{ title: string; body: string }>;
  serves: string[];
  heroImage?: {
    src: string;
    alt: string;
    caption: string;
    aspect: string;
  };
  privacy?: {
    stat: string;
    statLabel: string;
    note: string;
  };
  fieldNote: {
    label: string;
    title: string;
    body: string;
    photo?: {
      src: string;
      alt: string;
      caption: string;
      aspect: string;
    };
  };
  help: Array<{ label: string; href: string; note: string }>;
};

export const PROGRAM_CONTENT: Record<string, ProgramContent> = {
  gaurav: {
    standfirst:
      "A diagnosis is not the end of a life. It is the beginning of a long negotiation with work, family, medicine and stigma.",
    need: [
      "HIV reaches beyond the body. It can cost a person a job, a place in the family, or the trust of neighbours. The programme stays after the first hospital visit, when the immediate crisis has passed but the household is still fragile.",
      "The work is practical: counselling, medicine, food, and someone who does not disappear. The goal is not dependence. It is a family that can stand again.",
    ],
    work: [
      {
        title: "Counselling",
        body: "Space to speak about the diagnosis, treatment, disclosure and the decisions that follow.",
      },
      {
        title: "Medical and emotional support",
        body: "Help with hospital visits, prescriptions and follow-up, alongside someone who stays.",
      },
      {
        title: "Monthly ration",
        body: "Food support that gives a household room to breathe while it stabilises.",
      },
      {
        title: "Family rehabilitation",
        body: "Support for children and affected family members, with independence as the aim.",
      },
    ],
    serves: [
      "People living with HIV and their families",
      "Children and women who have lost a sole earner",
      "People facing stigma, isolation or poverty after a diagnosis",
    ],
    privacy: {
      stat: "100+",
      statLabel: "people living with HIV, along with their families",
      note: "No photo here — to protect people’s privacy. Families living with HIV can face stigma if they are identified.",
    },
    fieldNote: {
      label: "Why no photo",
      title: "Privacy comes first.",
      body: "We do not publish names or identifying details of the people we walk with, and faces in photographs are blurred. Protecting people’s privacy matters more than showing a photo.",
    },
    help: [
      {
        label: "Give",
        href: "/donate",
        note: "Support counselling, medicine and monthly ration.",
      },
      {
        label: "Volunteer",
        href: "/get-involved/volunteer",
        note: "Offer health or medical support where it fits.",
      },
      {
        label: "Partner",
        href: "/get-involved/partner",
        note: "Fund the care programme or an aspect of it.",
      },
    ],
  },

  jagruti: {
    standfirst:
      "Awareness is not a poster on a wall. It is the conversation that changes what a family does next.",
    need: [
      "Information about health, rights and safety often arrives late, or not at all. The programme takes it to the places where people already gather — a community hall, a school, a meeting of local stakeholders.",
      "The aim is not a crowd. It is a person who knows where to go, what to ask, and that they are allowed to ask.",
    ],
    work: [
      {
        title: "Health and HIV awareness",
        body: "Sessions that make prevention, testing and treatment legible, without shame.",
      },
      {
        title: "Women’s rights",
        body: "Conversations about safety, entitlement and the local systems that are supposed to respond.",
      },
      {
        title: "Community awareness",
        body: "Awareness gatherings addressed by Sahaara Sangati volunteers and local speakers.",
      },
      {
        title: "Youth development",
        body: "Sessions with young people on the issues that shape their next few years.",
      },
    ],
    serves: [
      "Community groups and local stakeholders",
      "Women and adolescent girls",
      "Young people",
    ],
    heroImage: {
      src: "/images/field/community-circle.jpg",
      alt: "A community gathering under a tree, with women and children seated on mats",
      caption:
        "A community gathering beside the settlement, under the shade of a tree.",
      aspect: "aspect-[4/3]",
    },
    fieldNote: {
      label: "From the field",
      title: "Women’s safety, in the room where it is discussed.",
      body: "On 31 January 2023, the team took part in a stakeholders’ meeting on women’s safety in Vasai. The meeting brought together people working on the same issue in the region — the quiet, unglamorous part of awareness work.",
      photo: {
        src: "/images/field/women-safety.jpg",
        alt: "Participants at a women's safety stakeholders' meeting in Vasai",
        caption: "Women’s safety stakeholders’ meeting, Vasai, 31 January 2023.",
        aspect: "aspect-[3/2]",
      },
    },
    help: [
      {
        label: "Give",
        href: "/donate",
        note: "Keep awareness sessions and community meetings running.",
      },
      {
        label: "Volunteer",
        href: "/get-involved/volunteer",
        note: "Help with event days, communications or design.",
      },
      {
        label: "Partner",
        href: "/get-involved/partner",
        note: "Host or sponsor a session for your community.",
      },
    ],
  },
};
