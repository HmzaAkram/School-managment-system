/** "Who it's for" pages: /for/<slug>/. Each lists only real product features. */

export interface Audience {
  slug: string;
  /** Menu label, e.g. "School owners". */
  label: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  /** The jobs this person does every week that Skoolms takes over. */
  jobs: { title: string; text: string; feature: string }[];
  /** A typical day/week, before and after. */
  before: string[];
  after: string[];
  features: string[];
}

export const AUDIENCES: Audience[] = [
  {
    slug: "school-owners",
    label: "School owners",
    title: "School Management Software for School Owners | Skoolms",
    description:
      "For school owners: see fee collection, outstanding fees, attendance and results from anywhere, and stop losing income to fees nobody followed up.",
    h1: "Know where your school's money and students stand, from anywhere",
    intro:
      "As an owner you need to know three things: is the fee coming in, are students attending, and are results holding up. Skoolms puts all three on one dashboard you can open on your phone, without waiting for the month-end register.",
    jobs: [
      { title: "Check fee collection", text: "See what has been collected this month and who still owes, without asking the accounts office.", feature: "fee-management" },
      { title: "Cut fee defaults", text: "Overdue families get a polite WhatsApp reminder in their own language, sent in one tap.", feature: "whatsapp-parent-alerts" },
      { title: "Watch attendance", text: "Spot falling attendance in a class early, before it shows up in results or withdrawals.", feature: "reports" },
      { title: "Ask quick questions", text: "Ask the AI assistant 'how much fee is pending?' and get an answer from your own records.", feature: "ai-assistant" },
    ],
    before: [
      "Fee position known only at month end, from the register",
      "Defaulters found late, reminders depend on the office having time",
      "Every number needs a phone call to the school",
    ],
    after: [
      "Collection and outstanding fees visible any day, on your phone",
      "A live defaulters list and one-tap WhatsApp reminders",
      "Attendance, fees and results on one dashboard",
    ],
    features: ["fee-management", "whatsapp-parent-alerts", "reports", "ai-assistant"],
  },
  {
    slug: "principals",
    label: "Principals",
    title: "School Management Software for Principals | Skoolms",
    description:
      "For principals: see unmarked classes, today's absentees, exam results and staff attendance in one place, and keep parents informed without extra paperwork.",
    h1: "Run the school day from one screen",
    intro:
      "Principals spend too much of the day chasing information: which class hasn't marked attendance, which teacher is absent, whether results are in. Skoolms brings it to one place so you can spend that time on teaching and parents.",
    jobs: [
      { title: "Morning attendance check", text: "See which classes haven't been marked yet, and who is absent, before first break.", feature: "attendance" },
      { title: "Staff attendance", text: "Record which teachers and staff are in each day.", feature: "attendance" },
      { title: "Exams and results", text: "Plan date sheets, let teachers enter marks and see results for every class.", feature: "exams-and-results" },
      { title: "Timetable", text: "Build and change class timetables; teachers see their own schedule.", feature: "timetable" },
    ],
    before: [
      "Walking round classes to check registers",
      "Results put together by hand from teachers' notebooks",
      "Timetable changes announced in the staffroom only",
    ],
    after: [
      "Unmarked classes and absentees listed automatically",
      "Teachers enter marks; results come together by class",
      "Timetable visible to every teacher and student",
    ],
    features: ["attendance", "exams-and-results", "timetable", "reports"],
  },
  {
    slug: "teachers",
    label: "Teachers",
    title: "Teacher Portal: Attendance, Marks & Diaries | Skoolms",
    description:
      "For teachers: mark attendance, enter marks, write the homework diary and grade assignments from your phone, once, with no copying into registers.",
    h1: "Record it once, from your phone",
    intro:
      "Teachers already record attendance, marks and homework. Skoolms lets you record each one once, on your own phone, and passes it to the office and to parents automatically.",
    jobs: [
      { title: "Attendance in a minute", text: "Mark your class present, absent or late from the classroom.", feature: "attendance" },
      { title: "Marks entry", text: "Enter marks for the whole class on one mark sheet.", feature: "exams-and-results" },
      { title: "Homework diary", text: "Write the diary once; parents see it in their portal.", feature: "teacher-portal" },
      { title: "Assignments", text: "Set assignments, see submissions and grade them.", feature: "teacher-portal" },
    ],
    before: [
      "Attendance in a register, then copied for the office",
      "Marks in a notebook, then into Excel, then onto a result card",
      "Homework written on the board and hoped to reach home",
    ],
    after: [
      "Attendance saved once and seen by the office straight away",
      "Marks entered once, results built automatically",
      "Diary entries parents can read and acknowledge",
    ],
    features: ["teacher-portal", "attendance", "exams-and-results", "timetable"],
  },
  {
    slug: "parents",
    label: "Parents",
    title: "Parent Portal: Attendance, Fees & Results | Skoolms",
    description:
      "For parents: see your child's attendance, marks, fees, homework diary and school notices on your phone, and get reminders on WhatsApp. No app to install.",
    h1: "Know how your child is doing, without calling the school",
    intro:
      "If your child's school uses Skoolms, you can see attendance, marks, fees, the homework diary and school notices from your phone's browser, and get messages from the school on WhatsApp. There's no app to install.",
    jobs: [
      { title: "Attendance", text: "See whether your child was in school, and request leave when they can't be.", feature: "parent-portal" },
      { title: "Fees", text: "See what's due, what's paid and print the bank challan.", feature: "fee-management" },
      { title: "Homework and results", text: "Read the daily diary and see marks after each exam.", feature: "parent-portal" },
      { title: "Messages on WhatsApp", text: "Fee reminders and absence alerts arrive as normal WhatsApp messages, in English, Urdu or Roman Urdu.", feature: "whatsapp-parent-alerts" },
    ],
    before: [
      "Calling the school to ask about fees or attendance",
      "Finding out about homework from a crumpled note",
      "Results only on result day",
    ],
    after: [
      "Fees, attendance and results on your phone any time",
      "The homework diary every day",
      "Messages from the school on WhatsApp",
    ],
    features: ["parent-portal", "whatsapp-parent-alerts", "fee-management", "exams-and-results"],
  },
];

export function getAudience(slug: string): Audience | undefined {
  return AUDIENCES.find((a) => a.slug === slug);
}
