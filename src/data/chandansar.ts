export type ChandansarFact = {
  value: string;
  label: string;
  note: string;
};

/**
 * Verified from the Chandansar yearly report, 2022–23 (15 public pages,
 * excluding the final contact and bank-details page).
 *
 * Every figure below describes that year only. None of them is a current
 * count, and none should be merged with the organisation-wide figures.
 */
export const CHANDANSAR = {
  year: "2022–23",
  title: "A year at Chandansar.",
  location: "Chandansar, Virar",
  standfirst:
    "The second centre began with a preschool and a study class. Two teachers, one social worker and one helper ran both. At first the staff walked to the community every day to bring the children; after a while the children started coming on their own.",
  facts: [
    {
      value: "25",
      label: "preschool children",
      note: "Enrolled that year",
    },
    {
      value: "50",
      label: "study-class children",
      note: "Daily after-school support",
    },
    {
      value: "91",
      label: "Ayushman cards",
      note: "Health-entitlement camp",
    },
    {
      value: "32",
      label: "eShram cards",
      note: "Worker registrations",
    },
    {
      value: "6",
      label: "adolescent girls",
      note: "Meeting at Dahisar",
    },
    {
      value: "50",
      label: "students at Independence Day",
      note: "Rally on 15 August",
    },
    {
      value: "75",
      label: "children at Republic Day",
      note: "Participating in batches",
    },
    {
      value: "23 / 30",
      label: "parents at two meetings",
      note: "First and second meeting",
    },
  ] satisfies ChandansarFact[],
  story: [
    {
      title: "Preschool and study class",
      body: "Twenty-five children were enrolled for preschool and fifty for the study class. Lessons covered discipline, manners, stories and poems. The report notes that the children soon bonded with the teachers.",
    },
    {
      title: "Health and work entitlements",
      body: "A camp helped ninety-one people from the community apply for Ayushman cards and thirty-two people register for eShram cards.",
    },
    {
      title: "Days the children remember",
      body: "Fifty students took part in the Independence Day rally. Fifty students received clothes and sweets at Diwali. Seventy-five children marked Republic Day in batches, with teachers and volunteers.",
    },
    {
      title: "Parents and counselling",
      body: "Two parents’ meetings were held — twenty-three parents at the first, thirty at the second. The social worker also counselled parents and children individually, and six girls from Chandansar attended a meeting with Suchita Banerjee at Dahisar.",
    },
    {
      title: "Food and the next neighbourhood",
      body: "Forty families in Jivdani Pada received khichadi packets through Rise Against Hunger. The team also surveyed Jivdani Pada in Virar East for a new preschool and study class.",
    },
    {
      title: "Awareness and in-kind support",
      body: "On 1 December, World AIDS Day, the team held an awareness rally and street play in Virar and Nalasopara. A computer donated by retired inspector Suresh Ingle, in memory of his late wife Kamal, made free computer-training classes possible; rice, oil, dal and papad came from Mr Chandrakant Ghodse in December 2022 for the Sahaara Kiran project.",
    },
  ],
} as const;
