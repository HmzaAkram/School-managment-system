/**
 * City landing pages: /school-management-software/<slug>/.
 *
 * Each page must be genuinely about that city (exam board, regulator,
 * languages, local disruptions), not the same text with the name swapped.
 * Faisalabad was left out on purpose: we had nothing verified to say about it
 * that isn't already on the Lahore or Rawalpindi page, and a near-duplicate
 * page hurts more than it helps. Add it when there is real local content.
 *
 * We do not claim local offices or customers in any city.
 */

export interface City {
  slug: string;
  name: string;
  province: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  /** Local context paragraphs. */
  context: string[];
  /** How Skoolms helps with the local situation; each links to a feature. */
  uses: { title: string; text: string; feature: string }[];
  facts: { label: string; value: string }[];
}

export const CITIES: City[] = [
  {
    slug: "lahore",
    name: "Lahore",
    province: "Punjab",
    title: "School Management Software in Lahore | Skoolms",
    description:
      "School management software for Lahore schools: fees, attendance and results in one place, plus WhatsApp notices to parents when smog closes schools at short notice.",
    h1: "School management software for schools in Lahore",
    intro:
      "Lahore has one of the largest private school sectors in Pakistan, from neighbourhood schools to multi-campus groups. Skoolms helps them keep fees, attendance and results in one place, and keep parents informed when the school year doesn't go to plan.",
    context: [
      "In recent winters, heavy smog has led the Punjab government to close schools in Lahore or move classes online with very little notice. On those days the school office needs to reach every family quickly, and teachers need a way to keep homework going.",
      "Most Lahore schools prepare students for the Board of Intermediate and Secondary Education (BISE) Lahore, and many larger schools also run Cambridge classes alongside. That means more than one exam calendar and set of results to manage in the same building.",
      "Competition between schools is strong, and parents compare. Clear, regular communication about attendance, fees and progress is part of what keeps families from moving their children.",
    ],
    uses: [
      { title: "Closure notices that reach every parent", text: "Post a notice in Skoolms and message parents on WhatsApp in Urdu, Roman Urdu or English when a closure is announced.", feature: "whatsapp-parent-alerts" },
      { title: "Homework continues on closure days", text: "Teachers write the daily homework diary in their portal, and parents see it on their phones at home.", feature: "parent-portal" },
      { title: "Several exam schedules in one system", text: "Set up separate exam terms and date sheets for each class, whatever board they follow.", feature: "exams-and-results" },
      { title: "Fees across campuses and classes", text: "Fee structures per class, bulk invoices and a live defaulters list keep collection on track.", feature: "fee-management" },
    ],
    facts: [
      { label: "Province", value: "Punjab" },
      { label: "Secondary board", value: "BISE Lahore" },
      { label: "Common languages for parent messages", value: "Urdu, Roman Urdu, English" },
      { label: "Local disruption to plan for", value: "Winter smog closures" },
    ],
  },
  {
    slug: "karachi",
    name: "Karachi",
    province: "Sindh",
    title: "School Management Software in Karachi | Skoolms",
    description:
      "School management software for Karachi schools: attendance, fees and results in one system, with WhatsApp alerts to parents when monsoon rain shuts schools.",
    h1: "School management software for schools in Karachi",
    intro:
      "Karachi's schools serve the largest city in the country, often with several sections per class and long journeys between home and school. Skoolms keeps attendance, fees and results organised at that scale, and keeps parents informed when the city stops.",
    context: [
      "Heavy monsoon rain in Karachi has repeatedly shut schools at short notice, with roads flooded and transport stopped. Schools need to reach every family the same morning, not after children have already set off.",
      "Matriculation exams in Karachi are run by the Board of Secondary Education Karachi (BSEK) and intermediate exams by the Board of Intermediate Education Karachi (BIEK), while many private schools also teach Cambridge O and A Levels.",
      "Private schools in Sindh are registered and regulated by the Directorate of Inspection and Registration of Private Institutions (DIRPIS). Keeping clean, complete records of students and fees makes it easier to answer any question about them.",
    ],
    uses: [
      { title: "Same-morning rain alerts", text: "Message every parent on WhatsApp in one session when the school decides to close.", feature: "whatsapp-parent-alerts" },
      { title: "Large classes, quick attendance", text: "Teachers mark big classes from their phones, and the office sees which sections haven't been marked yet.", feature: "attendance" },
      { title: "Complete fee records", text: "Every invoice and payment, including partial payments, recorded and reportable.", feature: "fee-management" },
      { title: "Results by section", text: "Teachers enter marks per subject; the principal sees results for every class and section.", feature: "exams-and-results" },
    ],
    facts: [
      { label: "Province", value: "Sindh" },
      { label: "Boards", value: "BSEK (matric), BIEK (intermediate)" },
      { label: "Private school regulator", value: "DIRPIS, Sindh" },
      { label: "Local disruption to plan for", value: "Monsoon rain closures" },
    ],
  },
  {
    slug: "islamabad",
    name: "Islamabad",
    province: "Islamabad Capital Territory",
    title: "School Management Software in Islamabad | Skoolms",
    description:
      "School management software for Islamabad schools: transparent fee records, attendance and results, and a parent portal for working parents who can't visit school.",
    h1: "School management software for schools in Islamabad",
    intro:
      "Islamabad's private schools work under their own regulator and serve many working parents who can't easily come to school during the day. Skoolms gives them clean fee records and a parent portal that answers questions without a visit.",
    context: [
      "Private schools in Islamabad are registered and regulated by the Private Educational Institutions Regulatory Authority (PEIRA), which also oversees the fees they charge. A clear record of every fee structure and invoice is the simplest way to stay ready for questions.",
      "Many Islamabad schools prepare students for the Federal Board of Intermediate and Secondary Education (FBISE), and a number of private schools also offer Cambridge qualifications.",
      "With both parents often at work during school hours, phone calls to the office about fees, attendance and homework pile up. Parents increasingly expect to check these things themselves.",
    ],
    uses: [
      { title: "Fee records you can show", text: "Fee structures per class and every invoice and payment, with collection reports for any period.", feature: "fee-management" },
      { title: "A parent portal for busy families", text: "Parents check attendance, fees, homework and results from their phones, any time.", feature: "parent-portal" },
      { title: "FBISE exam preparation", text: "Plan test terms and date sheets, and track results class by class through the year.", feature: "exams-and-results" },
      { title: "Fewer phone calls", text: "Absence alerts and fee reminders reach parents on WhatsApp in one tap.", feature: "whatsapp-parent-alerts" },
    ],
    facts: [
      { label: "Territory", value: "Islamabad Capital Territory" },
      { label: "Board", value: "FBISE" },
      { label: "Private school regulator", value: "PEIRA" },
      { label: "Common languages for parent messages", value: "English, Urdu, Roman Urdu" },
    ],
  },
  {
    slug: "rawalpindi",
    name: "Rawalpindi",
    province: "Punjab",
    title: "School Management Software in Rawalpindi | Skoolms",
    description:
      "School management software for Rawalpindi schools: admissions and withdrawals through the year, fee records, attendance and results, with parents kept informed.",
    h1: "School management software for schools in Rawalpindi",
    intro:
      "Rawalpindi schools sit next door to Islamabad but follow Punjab's rules and board, and many serve families who move with their jobs. Skoolms keeps student records, fees and results in order even when students join and leave through the year.",
    context: [
      "Rawalpindi is home to the army's General Headquarters, and many families move with postings. Schools see students join and leave in the middle of the year, and each move means records, fees and results that have to be right.",
      "Unlike their neighbours across the boundary in Islamabad, Rawalpindi schools fall under Punjab's education department, and most prepare students for the Board of Intermediate and Secondary Education (BISE) Rawalpindi.",
      "Punjab-wide decisions such as smog closures or changes to vacation dates apply here too, and parents expect to hear about them from the school promptly.",
    ],
    uses: [
      { title: "Mid-year admissions and withdrawals", text: "Add or remove a student and their attendance, fee and result history stays in one profile.", feature: "student-records" },
      { title: "Fees from the day a student joins", text: "Invoice new students from their joining month and see who still owes.", feature: "fee-management" },
      { title: "Results when a family moves", text: "A student's marks for every exam are kept together, ready when parents ask for them.", feature: "exams-and-results" },
      { title: "Province-wide announcements", text: "Tell every parent about closures and vacation changes on WhatsApp.", feature: "whatsapp-parent-alerts" },
    ],
    facts: [
      { label: "Province", value: "Punjab" },
      { label: "Secondary board", value: "BISE Rawalpindi" },
      { label: "Local pattern to plan for", value: "Students joining and leaving mid-year" },
      { label: "Common languages for parent messages", value: "Urdu, Roman Urdu, English" },
    ],
  },
  {
    slug: "multan",
    name: "Multan",
    province: "Punjab",
    title: "School Management Software in Multan | Skoolms",
    description:
      "School management software for Multan schools: settle fees before long summer vacations, track attendance and results, and message parents in Urdu or Roman Urdu.",
    h1: "School management software for schools in Multan",
    intro:
      "Multan's schools work through some of the hottest summers in Pakistan, with long vacations that can change at short notice. Skoolms helps them keep fees, attendance and communication with parents on track around those breaks.",
    context: [
      "Southern Punjab's summer heat is severe, and in recent years the Punjab government has brought summer vacations forward because of heatwaves. Schools need to tell parents about changed dates quickly and settle fee matters before the break.",
      "Fee collection over the vacation months is often where arrears build up. Knowing exactly who owes what before schools close makes the reopening month much easier.",
      "Most Multan schools prepare students for the Board of Intermediate and Secondary Education (BISE) Multan. Many families speak Saraiki at home and read messages in Urdu or Roman Urdu.",
    ],
    uses: [
      { title: "Clear dues before the break", text: "A live defaulters list and WhatsApp reminders let you settle fees before vacations start.", feature: "fee-management" },
      { title: "Vacation dates and homework", text: "Post notices and holiday homework that parents can read on their phones.", feature: "parent-portal" },
      { title: "Messages in Urdu or Roman Urdu", text: "Reminders and alerts go out in the language parents read most easily.", feature: "whatsapp-parent-alerts" },
      { title: "Attendance after reopening", text: "See quickly which students haven't returned after the holidays.", feature: "attendance" },
    ],
    facts: [
      { label: "Province", value: "Punjab (south)" },
      { label: "Secondary board", value: "BISE Multan" },
      { label: "Common languages for parent messages", value: "Urdu, Roman Urdu" },
      { label: "Local disruption to plan for", value: "Heatwaves and changes to summer vacation" },
    ],
  },
  {
    slug: "peshawar",
    name: "Peshawar",
    province: "Khyber Pakhtunkhwa",
    title: "School Management Software in Peshawar | Skoolms",
    description:
      "School management software for Peshawar schools: complete student and fee records under KP's regulator, attendance, results and WhatsApp messages to parents.",
    h1: "School management software for schools in Peshawar",
    intro:
      "Peshawar's private schools are regulated at provincial level in Khyber Pakhtunkhwa and serve families who often speak Pashto at home. Skoolms keeps their records complete and their messages to parents simple and clear.",
    context: [
      "Private schools in Khyber Pakhtunkhwa are registered and regulated by the Private Schools Regulatory Authority (PSRA). Complete records of enrolment and fees make it easier to answer whatever is asked of the school.",
      "Most Peshawar schools prepare students for the Board of Intermediate and Secondary Education (BISE) Peshawar.",
      "Many parents speak Pashto at home. Skoolms sends messages in Urdu, Roman Urdu or English. It does not write messages in Pashto, so schools usually choose Urdu or Roman Urdu for parents.",
    ],
    uses: [
      { title: "Complete enrolment records", text: "Every student, class and section in one place, with their history.", feature: "student-records" },
      { title: "Fee records for every invoice", text: "Fee structures, invoices, payments and collection reports.", feature: "fee-management" },
      { title: "Simple messages to parents", text: "Short, ready-written WhatsApp messages in Urdu or Roman Urdu.", feature: "whatsapp-parent-alerts" },
      { title: "BISE Peshawar exam preparation", text: "Plan tests and date sheets, and follow results through the year.", feature: "exams-and-results" },
    ],
    facts: [
      { label: "Province", value: "Khyber Pakhtunkhwa" },
      { label: "Secondary board", value: "BISE Peshawar" },
      { label: "Private school regulator", value: "PSRA, Khyber Pakhtunkhwa" },
      { label: "Parent message languages available", value: "Urdu, Roman Urdu, English (not Pashto)" },
    ],
  },
];

export function getCity(slug: string): City | undefined {
  return CITIES.find((c) => c.slug === slug);
}
