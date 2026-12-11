import type { Metadata } from "next";
import Link from "next/link";

import { ArrowLink } from "@/components/arrow-link";
import { BloomMotif } from "@/components/brand-motif";
import { PageHero } from "@/components/page-hero";
import { Photo } from "@/components/photo";
import { SectionHeading } from "@/components/section-heading";
import { ORG } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "The story of Sahaara Sangati: the work began in 2002, the NGO was established in 2012, and it has walked alongside families in the Vasai–Virar region ever since.",
};

const FACTS = [
  { label: "Work began", value: "2002" },
  { label: "Established", value: "2012" },
  { label: "80G certified", value: "2016" },
  { label: "Registration", value: ORG.registration },
];

const PROFILE = [
  "Sahaara Sangati is a registered non-governmental organisation (NGO), established in 2012, working towards the welfare and upliftment of underprivileged, vulnerable and marginalised communities in the Nallasopara, Vasai and Virar region.",
  "The organisation primarily focuses on HIV care and support, community development, education, street outreach and assistance to vulnerable individuals and families. Currently, Sahaara Sangati supports around 150 people living with HIV, along with their families, through continuous care and community-based interventions.",
  "Our HIV care initiatives include regular home visits, hospital visits and medical assistance, need-based ration distribution, and facilitation of ART medication in coordination with MDACS. We also organise awareness programmes, HIV awareness rallies, monthly support meetings, festival celebrations and other activities to promote health, dignity, social acceptance and reduce stigma and discrimination.",
  "Beyond HIV-related services, Sahaara Sangati extends support to vulnerable families and individuals through essential ration assistance, educational support, medical assistance and hospital visits. The organisation also works with street-connected children by providing need-based support, educational assistance and access to essential services.",
  "Additionally, we conduct de-addiction awareness and support programmes, street outreach activities and community awareness initiatives to address various social challenges.",
  "Through these ongoing efforts, Sahaara Sangati strives to reach people in need, strengthen vulnerable communities and create a more inclusive and supportive society.",
];

const STORY = [
  {
    year: "2002",
    title: "A hospital visit, then another.",
    paragraphs: [
      "Sahaara Sangati’s origin was initiated by Mr. Vinny Varghese and Mrs. Mini Varghese. During their social meetings, they thought about the problems in and around their neighbourhood: people living with HIV, and elderly or sick people abandoned by their families, living in nearby slums without medical care.",
      "They started by taking people to hospital and collecting medicines from government hospitals. It became clear that many families were financially very weak and often had no food at home. Sahaara Sangati began supplying monthly ration.",
    ],
  },
  {
    year: "The first turn",
    title: "Support that made itself unnecessary.",
    paragraphs: [
      "The counsel and timely help in kind supported whole families. Slowly, elder family members started working and earning. They were able to fight the disease, the stigma and the poverty, and to educate their children.",
      "As families became independent, the monthly ration moved to other people who needed it. That has remained the pattern: support is meant to be outgrown.",
    ],
  },
  {
    year: "2011",
    title: "A trust, and a wider circle.",
    paragraphs: [
      "Street children and runaways referred by other organisations found their way to Sahaara Sangati. Many of the people the organisation had walked with grew in wisdom and stature; some now hold positions as trustees on the board.",
      "In 2011, the members — with the help of other like-minded friends — registered the trust.",
    ],
  },
  {
    year: "2016",
    title: "80G certification.",
    paragraphs: [
      "In 2016 the trust received 80G certification, allowing donors to claim deduction under Section 80G of the Income Tax Act. The organisation remains a registered public trust, Reg. No. E-7295.",
    ],
  },
  {
    year: "Why here",
    title: "Beyond the boundary line.",
    paragraphs: [
      "In Mumbai there are many organisations working for many purposes. Beyond Bhayander, the boundary line of Mumbai, there is a lack of NGOs and organisations. Sahaara Sangati works among the dwellers of Naigaon, Vasai, Nallasopara and Virar.",
      "The people we work alongside are street children, the old and destitute, and HIV-affected families — mostly children and women who lost their sole bread earner.",
    ],
  },
  {
    year: "Today",
    title: "The same work, at a larger scale.",
    paragraphs: [
      "Sahaara Sangati runs Balwadis, tuition classes, adult literacy, women’s empowerment, teenager’s life-skills sessions, job placements, medical support and awareness programmes.",
      "Our dream is to provide shelter, education, strength and a family atmosphere; to teach dignity and develop skills so that people can stand on their own feet. We are reaching a generation that has lost hope and challenging it to start afresh.",
    ],
  },
];

const VALUES = [
  { name: "Compassion", note: "Begin with the person in front of you." },
  { name: "Human dignity", note: "No one is reduced to a diagnosis or a circumstance." },
  { name: "Community empowerment", note: "Families set the direction; we support it." },
  { name: "Education", note: "Learning is the most reliable route out." },
  { name: "Healthcare access", note: "Navigation, medicine and follow-up." },
  { name: "Self-reliance", note: "The goal is to no longer be needed." },
  { name: "Inclusion", note: "Secular, and open regardless of background." },
  { name: "Social justice", note: "The right to live with dignity." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        index="01"
        label="About"
        title="Twenty years of showing up."
        intro="Sahaara Sangati is a secular, non-governmental organisation working in the Vasai–Virar region. We began with hospital visits and monthly ration. We stayed for the years that followed."
      />

      <section className="relative overflow-hidden border-b-2 border-ink bg-flame text-ink">
        <BloomMotif className="pointer-events-none absolute -right-28 -top-32 h-80 w-80 text-ink opacity-[0.08]" />
        <div className="container-page relative">
          <dl className="grid grid-cols-2 md:grid-cols-4">
            {FACTS.map((fact, index) => (
              <div
                key={fact.label}
                className={`py-5 md:px-6 md:py-6 ${
                  index % 2 === 0 ? "pr-4" : "pl-4"
                } ${
                  index < 2
                    ? "border-b border-ink/30 md:border-b-0"
                    : ""
                } ${
                  index !== 3 ? "md:border-r md:border-ink/30" : ""
                } ${index === 0 ? "md:pl-0" : ""}`}
              >
                <dt className="text-[10px] font-semibold uppercase tracking-[0.15em]">
                  {fact.label}
                </dt>
                <dd className="mt-1 font-display text-2xl tracking-[-0.02em] sm:text-3xl">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="border-b border-rule">
        <div className="container-page py-16 md:py-24">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-4">
              <SectionHeading index="02" label="Organisational profile" />
              <h2 className="display-md mt-6">
                The organisation, in its own words.
              </h2>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-soft">
                A short profile of the trust, its focus and the people it walks
                with, supplied by the team.
              </p>
              <a
                href="/documents/sahaara-sangati-profile.docx"
                download
                className="btn btn-outline mt-7"
              >
                Download the profile
              </a>
            </div>

            <div className="lg:col-span-7 lg:col-start-6">
              <div className="border-t-2 border-ink pt-6">
                <p className="font-display text-2xl leading-snug tracking-[-0.02em] sm:text-3xl">
                  {ORG.strapline}
                </p>
                <div className="mt-6 space-y-4 text-[15px] leading-[1.75] text-ink-soft">
                  {PROFILE.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
                <blockquote className="mt-8 border-l-2 border-saffron pl-5 font-display text-xl leading-snug tracking-[-0.02em] text-ink sm:text-2xl">
                  “Our commitment is to reach the unreached, support the
                  vulnerable and make a meaningful difference in people’s
                  lives.”
                </blockquote>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-rule">
        <div className="container-page py-16 md:py-24">
          <SectionHeading index="03" label="The story" />

          <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-32">
                <Photo
                  src="/images/founders.jpg"
                  alt="Vinny and Mini Varghese standing together beside a lake and green hills"
                  caption="Vinny and Mini Varghese, who began the work in 2002."
                  index="Fig. 01"
                  aspect="aspect-[4/5]"
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  priority
                />
                <div className="mt-8 border-l-2 border-saffron pl-5">
                  <p className="font-display text-2xl leading-snug tracking-[-0.02em]">
                    The work began with a visit, not a plan.
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                    Two neighbours, a hospital, and a family that had been left
                    to manage alone.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="space-y-12">
                {STORY.map((chapter, index) => (
                  <article
                    key={chapter.title}
                    className={index === 0 ? "border-t border-rule pt-6" : ""}
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-saffron">
                        {chapter.year}
                      </span>
                      <span
                        aria-hidden="true"
                        className="h-px flex-1 bg-rule"
                      />
                    </div>
                    <h2 className="mt-4 font-display text-3xl tracking-[-0.025em] sm:text-[2.1rem]">
                      {chapter.title}
                    </h2>
                    <div
                      className={`mt-4 space-y-4 text-[15px] leading-[1.75] text-ink-soft ${
                        index === 0 ? "drop-cap" : ""
                      }`}
                    >
                      {chapter.paragraphs.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-rule">
        <div className="container-page py-16 md:py-24">
          <SectionHeading index="04" label="Mission and vision" />

          <div className="mt-10 grid lg:grid-cols-2">
            <div className="bg-forest p-8 text-paper md:p-12">
              <div className="flex items-baseline justify-between gap-4">
                <p className="eyebrow text-saffron-light">Mission</p>
                <span className="text-[10px] uppercase tracking-[0.16em] text-paper/70">
                  Why we are here
                </span>
              </div>
              <p className="mt-8 font-display text-3xl leading-[1.15] tracking-[-0.025em] sm:text-4xl">
                To restore, rebuild and nurture individuals and families who
                have lost hope — empowering them to become self-reliant and
                live with dignity.
              </p>
            </div>

            <div className="border border-rule p-8 md:p-12">
              <div className="flex items-baseline justify-between gap-4">
                <p className="eyebrow text-saffron">Vision</p>
                <span className="text-[10px] uppercase tracking-[0.16em] text-ink-soft">
                  What we work toward
                </span>
              </div>
              <p className="mt-8 font-display text-3xl leading-[1.15] tracking-[-0.025em] sm:text-4xl">
                A society where no human being suffers on the streets because
                of illness, poverty or a lack of resources — and where dignity
                is not a privilege.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-rule">
        <div className="container-page py-16 md:py-24">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-3">
              <SectionHeading index="05" label="What we hold to" />
            </div>
            <div className="lg:col-span-8 lg:col-start-5">
              <h2 className="display-md">
                Eight principles, in plain language.
              </h2>
              <div className="mt-9 grid gap-x-8 gap-y-7 sm:grid-cols-2">
                {VALUES.map((value, index) => (
                  <div
                    key={value.name}
                    className="border-t border-rule pt-4"
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="font-display text-xl tracking-[-0.02em]">
                        {value.name}
                      </h3>
                      <span className="text-[10px] font-semibold tabular-nums text-saffron">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                      {value.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-rule bg-paper-deep/40">
        <div className="container-page py-16 md:py-24">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-4">
              <SectionHeading index="06" label="Where we work" />
              <h2 className="display-md mt-6">
                Five places we know by name.
              </h2>
              <p className="lede mt-4 max-w-sm">
                Our work is place-based. These are the communities where
                families, balwadis and field teams meet us.
              </p>
            </div>

            <div className="lg:col-span-7 lg:col-start-6">
              <ol className="border-t border-rule">
                {ORG.areas.map((area, index) => (
                  <li
                    key={area}
                    className="flex items-baseline justify-between gap-4 border-b border-rule py-5"
                  >
                    <div className="flex items-baseline gap-5">
                      <span className="text-[10px] font-semibold tabular-nums text-saffron">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="font-display text-2xl tracking-[-0.02em] sm:text-3xl">
                        {area}
                      </span>
                    </div>
                    <span className="text-[10px] uppercase tracking-[0.14em] text-ink-soft">
                      Maharashtra
                    </span>
                  </li>
                ))}
              </ol>

              <p className="mt-6 max-w-xl text-sm leading-relaxed text-ink-soft">
                Write to us before planning a visit. Much of the work happens in
                community spaces and people’s homes, not at a public office.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                <ArrowLink href="/contact">Contact the team</ArrowLink>
                <Link
                  href="/board"
                  className="btn btn-sm btn-outline"
                >
                  Meet the board
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container-page py-16 md:py-20">
          <div className="flex flex-col items-start justify-between gap-6 border-t border-rule pt-8 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow text-ink-soft">Next</p>
              <h2 className="display-md mt-3">See what that looks like.</h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/programs" className="btn btn-solid">
                Our programmes
              </Link>
              <Link href="/impact" className="btn btn-outline">
                The record
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
