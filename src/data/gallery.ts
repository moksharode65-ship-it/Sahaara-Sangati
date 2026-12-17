export type GalleryPhoto = {
  src: string;
  alt: string;
  caption: string;
  aspect: string;
};

const RATION_CAPTION =
  "Distribution of ration through Seven Islands Shipping Company.";

const RALLY_CAPTION =
  "World AIDS Day awareness rally and street play, Virar and Nalasopara, 1 December 2022.";

export const GALLERY = {
  ration1: {
    src: "/images/gallery/ration-distribution-1.jpg",
    alt: "Sahaara Sangati team members and a family standing with ration bags in front of the Sahaara Sangati banner, with faces blurred",
    caption: RATION_CAPTION,
    aspect: "aspect-[3/4]",
  },
  ration2: {
    src: "/images/gallery/ration-distribution-2.jpg",
    alt: "A family with children standing with ration bags in front of the Sahaara Sangati banner, with faces blurred",
    caption: RATION_CAPTION,
    aspect: "aspect-[4/3]",
  },
  ration3: {
    src: "/images/gallery/ration-distribution-3.jpg",
    alt: "A group standing with ration bags in front of the Sahaara Sangati banner, with faces blurred",
    caption: RATION_CAPTION,
    aspect: "aspect-[4/3]",
  },
  ration4: {
    src: "/images/gallery/ration-distribution-4.jpg",
    alt: "A large group standing with ration bags in front of the Sahaara Sangati banner, with faces blurred",
    caption: RATION_CAPTION,
    aspect: "aspect-[4/3]",
  },
  ration5: {
    src: "/images/gallery/ration-distribution-5.jpg",
    alt: "Five people standing with ration bags in front of the Sahaara Sangati banner, with faces blurred",
    caption: RATION_CAPTION,
    aspect: "aspect-[3/4]",
  },
  ration6: {
    src: "/images/gallery/ration-distribution-6.jpg",
    alt: "Two women standing with ration bags in front of the Sahaara Sangati banner, with faces blurred",
    caption: RATION_CAPTION,
    aspect: "aspect-[3/4]",
  },
  ration7: {
    src: "/images/gallery/ration-distribution-7.jpg",
    alt: "Women and a child holding packets of rice distributed for khichdi in front of the Sahaara Sangati banner, with faces blurred",
    caption: RATION_CAPTION,
    aspect: "aspect-[16/7]",
  },
  rally1: {
    src: "/images/gallery/aids-rally-street-play.jpg",
    alt: "A street play performed in front of a crowd beside a Sahaara Sangati banner",
    caption: RALLY_CAPTION,
    aspect: "aspect-[16/9]",
  },
  rally2: {
    src: "/images/gallery/aids-rally-performance.jpg",
    alt: "A performer addressing a large roadside crowd holding AIDS awareness placards",
    caption: RALLY_CAPTION,
    aspect: "aspect-[4/3]",
  },
  rally3: {
    src: "/images/gallery/aids-rally-banner.jpg",
    alt: "Volunteers holding the Sahaara Sangati banner and AIDS awareness placards in a lane",
    caption: RALLY_CAPTION,
    aspect: "aspect-[4/3]",
  },
  rally4: {
    src: "/images/gallery/aids-rally-march.jpg",
    alt: "Volunteers marching on a street with the Sahaara Sangati banner and AIDS awareness placards",
    caption: RALLY_CAPTION,
    aspect: "aspect-[4/3]",
  },
  rally5: {
    src: "/images/gallery/aids-rally-street-play-crowd.jpg",
    alt: "A street play surrounded by a crowd under a flyover",
    caption: RALLY_CAPTION,
    aspect: "aspect-[16/7]",
  },
} satisfies Record<string, GalleryPhoto>;
