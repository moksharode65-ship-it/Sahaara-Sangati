# Sahaara Sangati

A complete redesign of the Sahaara Sangati website — a secular, non-governmental organisation working alongside families in the Vasai–Virar region since 2002.

The design is built as a **field journal** using the official logo palette — cream paper, near-black ink, vivid orange, leaf green and a blue-violet accent — with editorial typography, numbered sections, hairline rules, flat colour panels, outlined offset-shadow buttons and the organisation's own photographs. No stock imagery, no invented statistics; payment details come directly from the organisation, and faces in photographs are blurred.

## Run it locally (Windows)

**The easy way:** double-click `start.cmd`.

It checks for Node.js, installs dependencies the first time, starts the development server, and opens `http://localhost:3000` in your browser.

**The manual way:**

```bat
npm.cmd install
npm.cmd run dev
```

Then open [http://localhost:3000](http://localhost:3000).

> On this machine PowerShell blocks `npm.ps1`, which is why the commands and the launcher use `npm.cmd`. You do not need to change any system policy.

### Requirements

- Node.js 20.9 or newer (tested on Node 26)
- npm 10 or newer

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Home: the record, who we are, programmes, field record, field notes, ways to help |
| `/about` | The full origin story, mission, vision, values and service area |
| `/programs` | Four programmes in detail, including a privacy-first panel for HIV care |
| `/programs/community` | Community Development: balwadis, school support, family support |
| `/programs/gaurav` | Sahaara Gaurav: HIV counselling, medical support and privacy-first care |
| `/programs/jagruti` | Sahaara Jagruti: health, rights and community awareness |
| `/programs/kushal` | Sahaara Kushal: training, literacy and livelihood support |
| `/impact` | Verified numbers, a transparency note, the January 2023 Nallasopara record and the Chandansar 2022–23 year record |
| `/news` | Eight dated field notes from the two reports, with photographs and source references |
| `/get-involved` | Hub for volunteering, partnership and giving |
| `/get-involved/volunteer` | Dedicated volunteer page with its own application form |
| `/get-involved/partner` | Dedicated CSR and sponsorship page with its own enquiry form |
| `/get-support` | How families can ask for counselling, medical help, ration or school support |
| `/donate` | Honest giving page with a donation enquiry form and 80G note |
| `/contact` | Contact details and a dedicated message form |
| `/board` | The five board members, governance facts and the field report |
| `/faq` | Practical answers about volunteering, giving, privacy and the website |
| `/resources` | Both report downloads, governance facts and document requests |
| `/accessibility` | What is in place, known limitations and how to report a barrier |
| `/privacy` | Plain-language privacy policy |
| `/site-index` | Every page in one place, grouped by purpose |
| any unknown route | Custom 404 page |

## How the forms work

The forms do **not** post to a server. They validate your input and open your own email app with a pre-filled message addressed to `sahaarasangati@gmail.com`. Nothing typed into a form is stored by the website.

Each form also includes a `<noscript>` fallback: if JavaScript is off, the page shows the email address and asks the visitor to write directly.

This is deliberate: the site has no backend, no database and no third-party form service. If you later add a form endpoint (Formspree, Google Forms, a server action), update the submit handler in:

- `src/components/forms/volunteer-form.tsx`
- `src/components/forms/partner-form.tsx`
- `src/components/forms/donation-form.tsx`
- `src/components/forms/contact-form.tsx`

## Content and imagery

- All figures come from the organisation's own account and the current organisational profile: work began 2002, NGO established 2012, trust registered 2011, around 150 people living with HIV supported along with their families, 5 service areas, 5 board members, 80G since 2016, Reg. No. E-7295.
- The field photographs are taken from the organisation's public **Community Development Program, Nallasopara — January 2023** report and the **Chandansar yearly report, 2022–23**. Both PDFs are included under `public/documents/`.
- The `/news` page collects eight short field notes drawn from those two reports, each with its date, photograph (where one exists), source document and page reference. The same notes are previewed on Home, Impact and Resources.
- The official logo is redrawn from the supplied `Photo.pdf`: the web mark is `public/images/logo-mark.png` and the full lockup is `public/images/logo-full.png`.
- The Chandansar material is presented as a **2022–23** centre report, not as current organisation-wide statistics. It covers 25 preschool children, 50 study-class children, 91 Ayushman cards, 32 eShram cards, 6 adolescent girls at Dahisar, 50 students at Independence Day, 50 students at Diwali, 75 children at Republic Day, parents' meetings of 23 then 30, and khichadi packets for 40 families in Jivdani Pada. The web edition of the report is 15 pages and omits the final contact and bank-details page.
- The HIV care programme deliberately has no photograph, to protect the privacy of families.
- The tagline follows the official banner: **We dream. We care. We share.** / **साथ संवरना सपने साकार करना**. It is set in the header, the Home hero and the footer.
- The organisation profile supplied in `new things/Sahaara Profile.docx` is published as `public/documents/sahaara-sangati-profile.docx`, summarised on About and offered on Resources. The profile’s “established 2012” and “around 150 people living with HIV” are treated as current facts; 2002 remains the year the work began.
- No phone number is shown. The donate page displays the trust's Kotak Mahindra Bank account details and UPI QR code from the supplied card, and asks donors to email their transaction reference for an 80G receipt.

### Editing content

- Organisation details, programmes, service areas and field-record items: `src/data/site.ts`
- Field notes from the two reports, including dates and source pages: `src/data/field-notes.ts`
- Chandansar 2022–23 facts, story and image metadata: `src/data/chandansar.ts`
- Long-form programme page copy: `src/data/programContent.ts`
- Board names and portraits: `src/data/boardMembers.ts`
- Page copy: the relevant `src/app/**/page.tsx` file

## Build and production

```bat
npm.cmd run typecheck
npm.cmd run lint
npm.cmd run build
npm.cmd start
```

The production build uses `sharp` for image optimisation. No environment variables are required to run the site locally.

### Production URL

Set one optional variable when deploying to a custom domain:

```bat
set NEXT_PUBLIC_SITE_URL=https://your-domain.example
```

It is used for self-referencing canonical URLs, Open Graph metadata, breadcrumb structured data and the generated social preview image. Vercel builds use `VERCEL_PROJECT_PRODUCTION_URL` automatically when the variable is unset, and local development falls back to `http://localhost:3000`. Set the variable explicitly for a custom domain, or canonicals will point at the `*.vercel.app` address instead.

The build also generates `/manifest.webmanifest` with 192px and 512px icons and a 180px Apple touch icon, `/robots.txt` and a 1200×630 Open Graph image. Every page sets its own title, description, canonical URL and Open Graph/Twitter text. The layout also includes a styled error boundary, breadcrumbs on deep pages and a print stylesheet.

## Structure

```
src/
  app/                 routes, layout, global styles, 404
    manifest.ts        web app manifest with 192px and 512px icons
    robots.ts          robots policy
    opengraph-image.tsx generated 1200×630 social preview
    icon.png           512px favicon and install icon
    apple-icon.png     180px Apple touch icon
  components/
    forms/             four dedicated client-side forms
    breadcrumbs.tsx    visible trail plus BreadcrumbList structured data
    site-header.tsx    sticky navigation and mobile menu
    site-footer.tsx
    page-hero.tsx      shared editorial page opener
    section-heading.tsx
    latest-field-notes.tsx  latest three notes, feature and compact layouts
    photo.tsx          matted, captioned field photographs
    arrow-link.tsx
  data/
    site.ts            organisation facts, programmes, field record
    field-notes.ts     dated notes from the two public reports
    programContent.ts  long-form copy for the four programme pages
    boardMembers.ts
  lib/
    forms.ts           mailto builder shared by the forms
public/
  documents/           January 2023 and Chandansar 2022–23 field reports
  images/              archive and field photographs, board portraits
```

## Notes

- No analytics, advertising cookies or tracking scripts.
- The site respects `prefers-reduced-motion`.
- All photography is local; there are no remote image dependencies.
- Typography is self-hosted through `next/font` (Fraunces, Public Sans, Tiro Devanagari Hindi).
- The interface is built to WCAG 2.2 AA: visible focus rings, a skip link, labelled forms, keyboard-trapped mobile menu, 4.5:1 text contrast, 3:1 field boundaries and reduced-motion support.
- Every page has a print stylesheet that removes navigation, flattens dark panels, prevents stranded headings and shows external link URLs.
