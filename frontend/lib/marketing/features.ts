/**
 * Product feature modules for /features/ and /features/<slug>/.
 *
 * Every claim here was checked against the product (backend/routes/api.php and
 * the dashboards). Don't add a capability unless the app really has it.
 */

export interface FeatureFaq {
  q: string;
  a: string;
}

export interface Feature {
  slug: string;
  /** Short name used in menus and cards. */
  name: string;
  /** One line for cards (≈ 15–25 words). */
  summary: string;
  /** <title>, max ~60 characters. */
  title: string;
  /** Meta description, 120–155 characters. */
  description: string;
  h1: string;
  intro: string;
  /** The everyday problem this module removes. */
  problem: string;
  capabilities: { title: string; text: string }[];
  /** Who uses it in the school. */
  usedBy: string[];
  faqs: FeatureFaq[];
  related: string[];
}

export const FEATURES: Feature[] = [
  {
    slug: "student-records",
    name: "Student records",
    summary: "One profile per student with class, parents' contacts, attendance, fees and diary history.",
    title: "Student Records Software for Schools | Skoolms",
    description:
      "Keep every student's class, parent contacts, attendance, fee status and diary history in one profile. Promote whole classes at the end of the year.",
    h1: "Student records that stay up to date by themselves",
    intro:
      "Every student gets one profile. Attendance, fee invoices, marks and homework diaries attach to it automatically as teachers and the office do their daily work, so nobody has to copy information between registers.",
    problem:
      "In most schools a student's information lives in four places: the admission register, the class attendance register, the fee register and the result file. When a parent calls, someone has to check all four. When a phone number changes, it gets updated in one and forgotten in the others.",
    capabilities: [
      { title: "Complete student profile", text: "Name, class and section, parents' names and phone numbers, and contact details in one place." },
      { title: "Everything on one screen", text: "Each profile has tabs for overview, academics, attendance, fees and the homework diary, so the office can answer a parent's question in one call." },
      { title: "Classes, sections and subjects", text: "Set up your academic years, classes, sections and subjects once. Students, timetables, exams and fees all use the same structure." },
      { title: "Promote a class in one step", text: "At the end of the year, move students to their next class together instead of editing them one by one." },
      { title: "Parents linked to their children", text: "A parent account can see each of their children, which helps families with more than one child at the school." },
    ],
    usedBy: ["School office", "Principal", "Class teachers"],
    faqs: [
      { q: "Can we keep our existing admission numbers?", a: "Yes. Students are entered with your school's own details, so you keep the numbering parents and staff already know." },
      { q: "Who can see a student's profile?", a: "The school office sees all students. Teachers see the students in their classes. Parents and students see only their own records." },
    ],
    related: ["attendance", "fee-management", "parent-portal"],
  },
  {
    slug: "attendance",
    name: "Attendance",
    summary: "Mark a class in about a minute, see who hasn't marked yet, and alert absent students' parents on WhatsApp.",
    title: "Attendance System for Schools | Skoolms",
    description:
      "Mark student attendance by class on any phone, track staff attendance, see which classes are still unmarked, and message absent students' parents on WhatsApp.",
    h1: "An attendance system for schools that teachers actually finish",
    intro:
      "Teachers mark their class on a phone or laptop: present, absent or late. The office sees the whole school's attendance as it comes in, and can send absent students' parents a WhatsApp message in one tap.",
    problem:
      "Paper registers get filled in, but rarely checked. By the time anyone notices a student has been absent for a week, the parents haven't been told and the reason is lost.",
    capabilities: [
      { title: "Mark by class", text: "Teachers open their class and mark each student present, absent or late. The office can mark too." },
      { title: "Unmarked classes list", text: "See which classes haven't been marked yet today, so you can follow up before the morning is over." },
      { title: "Staff attendance", text: "Record daily attendance for teachers and staff alongside students." },
      { title: "Absence alerts on WhatsApp", text: "Open today's absentees and send each parent a ready-written WhatsApp message in English, Urdu or Roman Urdu." },
      { title: "Leave requests", text: "Parents can request leave from the parent portal, and the school approves or rejects it." },
      { title: "Attendance reports", text: "Attendance trends by class and by student over any period, for the principal and for parent meetings." },
    ],
    usedBy: ["Teachers", "School office", "Principal", "Parents"],
    faqs: [
      { q: "Do teachers need a computer?", a: "No. Skoolms works in the browser on any smartphone, so teachers can mark attendance from the classroom." },
      { q: "Do parents get absence messages automatically?", a: "The school sends them. Skoolms prepares the message for each absent student and opens it in WhatsApp, and a staff member presses send. This keeps messages coming from your school's own number." },
    ],
    related: ["whatsapp-parent-alerts", "reports", "teacher-portal"],
  },
  {
    slug: "fee-management",
    name: "Fee management",
    summary: "Fee structures per class, invoices in bulk, partial payments, bank challans and a live list of defaulters.",
    title: "Fee Management Software for Schools | Skoolms",
    description:
      "Set fee structures per class, generate invoices in bulk, record full and partial payments, print 3-part bank challans and see every defaulter in one list.",
    h1: "Fee management software that shows who still owes, every day",
    intro:
      "Set up each class's fees once, generate invoices for everyone in one go, and record payments as they come in. Skoolms keeps a live list of who has paid, who has paid part, and who still owes, so fee follow-up stops depending on someone's memory.",
    problem:
      "With a fee register and cash slips, it takes hours to work out who hasn't paid this month. Reminders go out late or not at all, and the same few families fall further behind.",
    capabilities: [
      { title: "Fee structures per class", text: "Monthly, quarterly, annual or one-time fees, set per class with their own due day." },
      { title: "Invoices in bulk", text: "Generate invoices for every student instead of writing slips by hand." },
      { title: "Full and partial payments", text: "Record payments as they arrive. Invoices show as paid, partly paid or unpaid." },
      { title: "3-part bank challans", text: "Parents can print a 3-fold bank challan (bank, school and parent copy) from the parent portal." },
      { title: "Defaulters list and reminders", text: "See every outstanding invoice and send polite WhatsApp reminders to parents in their own language." },
      { title: "Collection reports and expenses", text: "Fee collection reports for any period, plus a record of school expenses so you can see what's coming in and going out." },
    ],
    usedBy: ["School office", "Accounts", "Principal", "Parents"],
    faqs: [
      { q: "Can parents see what they owe?", a: "Yes. Parents see their child's invoices and payment history in the parent portal and can print the bank challan." },
      { q: "Does Skoolms collect fees online?", a: "No. Parents pay the way they do now, at the bank or at school, and the office records the payment in Skoolms." },
    ],
    related: ["whatsapp-parent-alerts", "reports", "parent-portal"],
  },
  {
    slug: "exams-and-results",
    name: "Exams and results",
    summary: "Exam terms, date sheets, marks entry by teachers and results for every class.",
    title: "Student Result Management Software | Skoolms",
    description:
      "Plan exam terms and date sheets, let teachers enter marks on a mark sheet, and give principals and parents results for every class without hand-written result files.",
    h1: "Exams and results without the hand-written result file",
    intro:
      "Create an exam term, publish the date sheet for each class, and let teachers enter marks for their own subjects. Results come together automatically for the principal, and parents see their child's marks in the portal.",
    problem:
      "At exam time, marks travel from answer sheets to teachers' notebooks to an Excel file to a hand-written result. Every copy is a chance for a mistake, and results take days to put together.",
    capabilities: [
      { title: "Exam terms", text: "Set up each exam term (mid-terms, finals, monthly tests) for the academic year." },
      { title: "Date sheets", text: "Schedule each paper by class and subject, and print the schedule." },
      { title: "Marks entry by teachers", text: "Teachers open a mark sheet for their subject and enter marks for the whole class." },
      { title: "Results by class", text: "The principal sees results for every class in one report." },
      { title: "Results for parents and students", text: "Students and parents see marks and a grades summary in their portal." },
    ],
    usedBy: ["Teachers", "Exam coordinator", "Principal", "Parents and students"],
    faqs: [
      { q: "Can each teacher only enter marks for their own subject?", a: "Teachers enter marks through their own portal for the classes and subjects they teach." },
      { q: "Do parents see results straight away?", a: "Parents see marks in the portal once they have been entered." },
    ],
    related: ["teacher-portal", "reports", "timetable"],
  },
  {
    slug: "timetable",
    name: "Timetable",
    summary: "Class timetables by day and period, with each teacher's schedule and a view for students.",
    title: "School Timetable Software | Skoolms",
    description:
      "Build class timetables by day and period with a subject and teacher for each slot. Teachers see their own schedule and students see their class timetable.",
    h1: "A school timetable everyone can see",
    intro:
      "Build the timetable for each class by day and period, with a subject and teacher in each slot. Teachers see their own schedule on their profile, and students and parents see the class timetable in the portal.",
    problem:
      "A timetable pinned to the staffroom wall is out of date the moment one teacher leaves or a class is split. Nobody outside the staffroom can see it.",
    capabilities: [
      { title: "Timetable by class", text: "Set the subject and teacher for every period, day by day." },
      { title: "Teacher schedules", text: "Each teacher's weekly schedule appears on their profile, built from the class timetables." },
      { title: "Student and parent view", text: "Students and parents see their class timetable in the portal." },
      { title: "Quick changes", text: "Edit a single slot, or clear a timetable and start again for a new term." },
    ],
    usedBy: ["Principal", "Coordinators", "Teachers", "Students and parents"],
    faqs: [
      { q: "Can we change the timetable mid-term?", a: "Yes. Edit any slot and the change shows for teachers and students straight away." },
    ],
    related: ["teacher-portal", "exams-and-results", "student-records"],
  },
  {
    slug: "whatsapp-parent-alerts",
    name: "WhatsApp parent alerts",
    summary: "Ready-written fee reminders and absence alerts, sent from your school's WhatsApp in one tap.",
    title: "WhatsApp Fee Reminders & Absence Alerts | Skoolms",
    description:
      "Send parents fee reminders and absence alerts on WhatsApp in English, Urdu or Roman Urdu. Skoolms writes the message; your school sends it in one tap.",
    h1: "Fee reminders and absence alerts parents actually read",
    intro:
      "Parents read WhatsApp. Skoolms lists today's absentees and every family with overdue fees, writes a polite message for each one in English, Urdu or Roman Urdu, and opens it in WhatsApp. A staff member presses send, and Skoolms records who was contacted.",
    problem:
      "Calling parents one by one about fees and absences takes the office hours every week, so it gets put off. SMS messages are easy to ignore, and printed notes don't always reach home.",
    capabilities: [
      { title: "Overdue fee list", text: "Every family with an outstanding invoice, with the amount, ready to remind." },
      { title: "Today's absentees", text: "Students marked absent today, ready to alert their parents." },
      { title: "Three languages", text: "Messages in English, Urdu or Roman Urdu, so parents read them in the language they're comfortable with." },
      { title: "From your school's own number", text: "Messages open in WhatsApp on the staff member's phone and are sent from your school's account, so parents know who they're from." },
      { title: "Message log", text: "Skoolms keeps a log of which parents were messaged and when, so two people don't chase the same family." },
    ],
    usedBy: ["School office", "Accounts", "Principal"],
    faqs: [
      { q: "Do we need the WhatsApp Business API?", a: "No. Messages open in the WhatsApp app your school already uses, so there's no API setup or per-message fee from Skoolms." },
      { q: "Do parents need to install anything?", a: "No. They receive a normal WhatsApp message." },
    ],
    related: ["fee-management", "attendance", "parent-portal"],
  },
  {
    slug: "parent-portal",
    name: "Parent and student portal",
    summary: "Parents and students see attendance, marks, fees, diaries and notices in any browser. No app to install.",
    title: "Parent Portal for Schools | Skoolms",
    description:
      "A parent portal for schools: parents see attendance, marks, fee invoices, homework diaries, assignments and notices for each child in any browser, with no app.",
    h1: "A parent portal that works on any phone, with no app to install",
    intro:
      "Parents and students sign in from any phone browser. They see attendance, marks, fee invoices, the homework diary, assignments, the timetable and school notices, and parents with more than one child at the school see each of them.",
    problem:
      "Parents ask the same questions every day: was my child in school, what's the homework, how much do we owe? Each question is a phone call or a visit to the office.",
    capabilities: [
      { title: "Attendance and results", text: "Attendance history and a summary of marks and grades for each exam." },
      { title: "Fees and challans", text: "Invoices, payment history and a printable 3-part bank challan." },
      { title: "Homework diary", text: "Daily diary entries from teachers, which parents can acknowledge." },
      { title: "Assignments", text: "Students see assignments and submit their work." },
      { title: "Notices and timetable", text: "School announcements and the class timetable." },
      { title: "Leave requests", text: "Request leave for a child and see whether it was approved." },
    ],
    usedBy: ["Parents", "Students"],
    faqs: [
      { q: "Is there an app to download?", a: "No. The portal opens in the phone's browser, so it works on any smartphone without using storage space." },
      { q: "Can a parent with two children use one login?", a: "Yes. A parent account shows each of their children at the school." },
    ],
    related: ["whatsapp-parent-alerts", "fee-management", "exams-and-results"],
  },
  {
    slug: "teacher-portal",
    name: "Teacher portal",
    summary: "Classes, attendance, marks entry, homework diaries, assignments and student reviews in one place.",
    title: "Teacher Portal for Schools | Skoolms",
    description:
      "Teachers mark attendance, enter marks, write homework diaries, set and grade assignments and see their timetable from one portal on their own phone.",
    h1: "Everything a teacher records, in one place",
    intro:
      "Teachers sign in on their own phone or laptop to see their classes and students, mark attendance, enter marks, write the homework diary, set and grade assignments, and note reviews of each student's progress.",
    problem:
      "Teachers keep attendance in one register, marks in a notebook and homework on the board. Each record has to be copied again for the office, and nothing reaches parents unless the student remembers to pass it on.",
    capabilities: [
      { title: "My classes", text: "Each teacher sees the classes and students they teach." },
      { title: "Attendance", text: "Mark the class and see an attendance summary." },
      { title: "Marks entry", text: "Open the mark sheet for an exam and enter the whole class's marks." },
      { title: "Homework diary", text: "Write the daily diary once; parents see it in their portal." },
      { title: "Assignments", text: "Set assignments, see submissions and grade them." },
      { title: "Student reviews and performance", text: "Record notes on each student's progress and see class performance." },
    ],
    usedBy: ["Teachers"],
    faqs: [
      { q: "Do teachers see other teachers' classes?", a: "No. Teachers see the classes and subjects assigned to them." },
    ],
    related: ["attendance", "exams-and-results", "timetable"],
  },
  {
    slug: "reports",
    name: "Reports",
    summary: "Dashboards and reports for attendance, fee collection and results, for the principal and owner.",
    title: "School Reports & Dashboards | Skoolms",
    description:
      "See attendance, fee collection, outstanding fees and exam results on one dashboard. Reports for any period, so principals and owners can act on facts.",
    h1: "Reports that tell you how the school is doing today",
    intro:
      "The principal's dashboard shows students, staff, today's attendance, fees collected and fees outstanding. Detailed reports cover attendance, fee collection and exam results for any period.",
    problem:
      "When the numbers live in registers and Excel files, the owner hears about a fee shortfall or falling attendance weeks late, after the month has closed.",
    capabilities: [
      { title: "Principal dashboard", text: "Students, staff, attendance, fee collection and outstanding fees at a glance." },
      { title: "Attendance report", text: "Attendance by class and student over any date range." },
      { title: "Fee collection report", text: "What was collected, what is outstanding and who owes it." },
      { title: "Results report", text: "Exam results by class." },
      { title: "Recent activity", text: "A feed of what has happened in the school recently." },
    ],
    usedBy: ["School owner", "Principal", "Accounts"],
    faqs: [
      { q: "Can the owner see reports without being in the school?", a: "Yes. Skoolms runs in the browser, so reports are available from anywhere with an internet connection." },
    ],
    related: ["fee-management", "attendance", "exams-and-results"],
  },
  {
    slug: "ai-assistant",
    name: "AI assistant",
    summary: "Ask questions about your school's records in plain English or Roman Urdu and get an answer from your own data.",
    title: "AI Assistant for School Records | Skoolms",
    description:
      "Ask Skoolms questions like 'which students have pending fees?' in English or Roman Urdu. Answers come from your school's own records, limited to what you may see.",
    h1: "Ask your school's records a question",
    intro:
      "Instead of building a report, type a question: how many students are enrolled, who was absent today, which fees are still pending, what did we spend this month. The assistant looks up your school's records and answers in plain language. It understands common Roman Urdu words too.",
    problem:
      "The answer to a simple question is often spread across several screens. Busy principals and owners don't have time to filter and add up.",
    capabilities: [
      { title: "For the office and principal", text: "Questions about enrolment, student and staff attendance, fees collected and outstanding, and school expenses." },
      { title: "For teachers", text: "Questions about their own classes, attendance, assignments and timetable." },
      { title: "For parents and students", text: "Questions about their own attendance, fees, homework, timetable, results and notices." },
      { title: "Roman Urdu understood", text: "Words like 'bache', 'haziri', 'baki' and 'kharcha' are understood alongside English." },
      { title: "Only your own data", text: "Each person can only ask about records their role already lets them see." },
    ],
    usedBy: ["School owner", "Principal", "School office", "Teachers", "Parents and students"],
    faqs: [
      { q: "Where are questions processed?", a: "The question and the records needed to answer it are sent to Google's Gemini AI service, which writes the answer. See our Privacy Policy for details." },
      { q: "Can the answers be wrong?", a: "They can. Use the assistant for quick answers, and check anything important, such as amounts owed, in the relevant report." },
    ],
    related: ["reports", "fee-management", "attendance"],
  },
];

export function getFeature(slug: string): Feature | undefined {
  return FEATURES.find((f) => f.slug === slug);
}
