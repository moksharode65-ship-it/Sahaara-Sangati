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
  community: {
    standfirst:
      "A child who has somewhere to go in the morning has a better chance of staying in school. The community programme builds that place — and then keeps it open.",
    need: [
      "The families Sahaara Sangati walks with include street children, older people, and households that have lost their main earner. For a child, the first thing that changes is the day itself: no school, no routine, no adult watching.",
      "The programme starts with what is missing — a place to learn, a meal, school materials, or someone who can speak to a hospital. It stays long enough for the family to find its feet.",
    ],
    work: [
      {
        title: "Balwadi, every day",
        body: "At Dumping Ground and Ekta Nagar, children learn and play on mats beside their homes. The balwadi is a routine before it is a classroom.",
      },
      {
        title: "School support",
        body: "Bags, uniforms, books and fees that keep a child in school for another year.",
      },
      {
        title: "Family support",
        body: "Monthly ration and grocery support for households in crisis, including distributions supported by Rise Against Hunger India and Seven Islands Shipping Company.",
      },
      {
        title: "Days that belong to the community",
        body: "Makar Sankranti kites and Republic Day programmes, celebrated with the children and families rather than around them.",
      },
    ],
    serves: [
      "Children in the Dumping Ground and Ekta Nagar communities",
      "Families who need school or ration support",
      "Women and older people in the wider community",
    ],
    heroImage: {
      src: "/images/field/balwadi.jpg",
      alt: "Children writing in notebooks on a mat during an outdoor balwadi session",
      caption:
        "Balwadi session at Dumping Ground, with the Sahaara Sangati banner behind.",
      aspect: "aspect-[4/3]",
    },
    fieldNote: {
      label: "From the January 2023 report",
      title: "A month of ordinary, specific work.",
      body: "The report records daily balwadi sessions at Dumping Ground and Ekta Nagar, life-skills sessions with adolescent girls, Makar Sankranti kites, Republic Day, and the monthly grocery support that holds a household steady. No single item is dramatic. Together they are the programme.",
    },
    help: [
      {
        label: "Give",
        href: "/donate",
        note: "Sponsor a balwadi, school materials or a month of ration.",
      },
      {
        label: "Volunteer",
        href: "/get-involved/volunteer",
        note: "Teach, tutor, or help on event days.",
      },
      {
        label: "Partner",
        href: "/get-involved/partner",
        note: "Sponsor a balwadi through CSR or institutional support.",
      },
    ],
  },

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
      note: "No photograph here, by design. Families living with HIV have reason to fear exposure.",
    },
    fieldNote: {
      label: "Privacy first",
      title: "Dignity before documentation.",
      body: "We do not publish names or identifying details of the people we walk with, and faces in photographs are blurred. Their dignity comes before our documentation.",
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

  kushal: {
    standfirst:
      "A skill is only useful if it leads somewhere. The programme pairs training with the practical support that makes work possible.",
    need: [
      "For many families, the barrier is not ambition. It is the gap between the work available and the skills, literacy or confidence required to take it.",
      "The programme works on that gap from both sides: building skills, and helping people find the first opportunity to use them.",
    ],
    work: [
      {
        title: "Vocational training",
        body: "Practical skill-building in areas that can lead to work.",
      },
      {
        title: "Adult literacy",
        body: "Reading, writing and numeracy for adults who missed out on school.",
      },
      {
        title: "Women’s empowerment",
        body: "Workshops that build confidence, decision-making and financial independence.",
      },
      {
        title: "Teen life-skills",
        body: "Sessions with adolescent girls on health, safety, confidence and the decisions ahead.",
      },
      {
        title: "Job placement support",
        body: "Help turning training into a first job or a steadier source of income.",
      },
    ],
    serves: [
      "Women seeking work or independence",
      "Young people preparing for work",
      "Adults building literacy and numeracy skills",
    ],
    heroImage: {
      src: "/images/field/skills.jpg",
      alt: "Adolescent girls gathered in a circle during a life-skills session",
      caption: "A life-skills session with adolescent girls from the community.",
      aspect: "aspect-[4/3]",
    },
    fieldNote: {
      label: "From the January 2023 report",
      title: "Life skills, before livelihoods.",
      body: "The report records sessions with adolescent girls on health, safety, confidence and the decisions that shape their next few years. Training begins with the belief that a young person can choose.",
    },
    help: [
      {
        label: "Give",
        href: "/donate",
        note: "Support training, stipends and job placement.",
      },
      {
        label: "Volunteer",
        href: "/get-involved/volunteer",
        note: "Teach a skill, review a CV, or share a trade.",
      },
      {
        label: "Partner",
        href: "/get-involved/partner",
        note: "Offer a training pathway or a first placement.",
      },
    ],
  },
};
