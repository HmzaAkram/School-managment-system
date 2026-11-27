/**
 * Blog articles for /blog/ and /blog/<slug>/.
 *
 * Body blocks are plain data so pages render on the server with no extra
 * libraries. Inline links use [text](/path) inside paragraphs and list items.
 * No statistics or customer stories are invented here; keep it that way.
 */

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "tip"; text: string };

export interface Post {
  slug: string;
  title: string;
  /** <title>, max ~60 characters. */
  seoTitle: string;
  description: string;
  excerpt: string;
  published: string; // ISO date
  updated: string; // ISO date
  readingMinutes: number;
  author: string;
  body: Block[];
  related: string[]; // feature slugs
}

export const POSTS: Post[] = [
  {
    slug: "move-school-from-paper-registers-to-software",
    title: "How to move a school from paper registers to software",
    seoTitle: "Moving a School from Paper Registers to Software",
    description:
      "A step-by-step plan for moving a school's attendance, fee and student registers to software without disrupting classes or confusing parents.",
    excerpt:
      "Most schools that try software and give up don't fail because of the software. They fail because they tried to change everything on one Monday. Here is a calmer way to do it.",
    published: "2026-11-27",
    updated: "2026-11-27",
    readingMinutes: 7,
    author: "Skoolms team",
    related: ["student-records", "attendance", "fee-management"],
    body: [
      { type: "p", text: "Most schools that try school management software and give up don't fail because of the software. They fail because they tried to change everything on one Monday morning: attendance, fees, results and parent messages all at once, with staff who were never shown how. This guide sets out a calmer way to move from paper registers to software, one register at a time." },
      { type: "h2", text: "1. Decide what problem you are solving first" },
      { type: "p", text: "Write down the one thing that costs your school the most today. For many schools it is fees: nobody can say quickly who still owes this month. For others it is attendance that is marked but never checked, or results that take a week to put together. Start with that register. A quick early win convinces staff far better than a long list of features." },
      { type: "h2", text: "2. Clean your student list before you enter it" },
      { type: "p", text: "Everything else hangs off the student list, so it is worth an afternoon of checking. For every student you need at least:" },
      { type: "ul", items: ["Full name, spelt the way the school uses it", "Class and section", "Father's or guardian's name", "A working phone number for the parent, ideally the one they use for WhatsApp"] },
      { type: "p", text: "Ask class teachers to check their own class lists. They will spot students who left months ago and phone numbers that no longer work. If your list is already in Excel, keep it in one sheet with one row per student; that makes it much easier to move." },
      { type: "h2", text: "3. Set up the structure once" },
      { type: "p", text: "Before adding students, set up the things every other record depends on: the academic year, classes, sections and subjects. Then add your fee structures: what each class pays, how often, and on which day it falls due. Getting this right at the start saves you correcting hundreds of records later." },
      { type: "h2", text: "4. Carry over what parents already owe" },
      { type: "p", text: "The most common mistake when moving fees to software is starting from zero and forgetting the arrears in the old register. Before you switch, make a list of every family with unpaid fees and the amount. Agree with the owner how those balances will be recorded in the new system, so that nobody's debt quietly disappears and nobody is charged twice." },
      { type: "h2", text: "5. Pick a clean start date" },
      { type: "p", text: "Start at the beginning of a month or a term, not in the middle. A clean start date means this month's fees and attendance are entirely in the new system and last month's are entirely in the old register. Mixing the two inside one month is where confusion begins." },
      { type: "h2", text: "6. Train teachers on one task first" },
      { type: "p", text: "Teachers have the least time to learn something new. Show them one task, usually marking attendance on their phone, and let them do only that for the first week or two. Once it is routine, add the homework diary, then marks entry before the next exam." },
      { type: "tip", text: "Ask one confident teacher to be the go-to person in the staffroom. Colleagues will ask them before they ask the office." },
      { type: "h2", text: "7. Run the old register alongside for a short time" },
      { type: "p", text: "For the first two or three weeks, keep the paper register going alongside the software for the register you moved first. Compare them at the end of each week. When they match and staff stop reaching for the paper, retire it. Don't keep both forever: double entry is exactly the work you were trying to remove." },
      { type: "h2", text: "8. Tell parents what is changing" },
      { type: "p", text: "Parents notice when a fee reminder or absence message suddenly arrives on WhatsApp. Send a short note first explaining that the school now keeps records digitally, which number messages will come from, and how they can see their child's attendance and fees. Write it in the language your parents read most easily: often Urdu or Roman Urdu rather than English." },
      { type: "h2", text: "9. Then move the next register" },
      { type: "p", text: "Once the first register is settled, move the next one the same way: attendance, then fees, then exams and results, or whatever order suits your school. Each one goes faster than the last, because the students and classes are already there." },
      { type: "h2", text: "A simple timeline" },
      { type: "ol", items: ["Week 1: clean the student list and collect the fee arrears", "Week 2: set up classes, subjects and fee structures; enter students", "Weeks 3–5: run your first register in parallel with paper, and train teachers", "After that: retire the paper register and move the next one"] },
      { type: "p", text: "This is the approach we follow when setting a school up on Skoolms: see [student records](/features/student-records/), [attendance](/features/attendance/) and [fee management](/features/fee-management/), or [book a demo](/contact/) and we'll plan it with you." },
    ],
  },
  {
    slug: "track-fee-defaulters-without-chasing-parents",
    title: "How to track fee defaulters without chasing parents",
    seoTitle: "How to Track School Fee Defaulters Without Chasing",
    description:
      "Practical ways for schools to keep an accurate defaulters list, remind parents politely on time, and cut arrears without uncomfortable phone calls.",
    excerpt:
      "Most fee arrears aren't caused by parents who won't pay. They are caused by reminders that go out late, inconsistently, or not at all. Here's how to fix the system rather than chase people.",
    published: "2026-11-27",
    updated: "2026-11-27",
    readingMinutes: 6,
    author: "Skoolms team",
    related: ["fee-management", "whatsapp-parent-alerts", "reports"],
    body: [
      { type: "p", text: "Every school has a few families who are always behind on fees. But most arrears don't come from parents who refuse to pay. They come from a system where reminders go out late, inconsistently, or only when someone in the office finds the time. Fix the system and most of the chasing disappears." },
      { type: "h2", text: "Start with one accurate list" },
      { type: "p", text: "You can't follow up on what you can't see. If finding this month's defaulters means going through a fee register page by page, the list will always be out of date. Whatever tool you use, you need a single list that shows, for every family: what was billed, what has been paid, and what is still outstanding, updated as soon as a payment is recorded." },
      { type: "p", text: "Record partial payments as partial payments. A parent who paid half has done something different from a parent who paid nothing, and your reminders should reflect that." },
      { type: "h2", text: "Bill on the same day every month" },
      { type: "p", text: "Issue fee invoices or challans on a fixed date with a clear due date. When parents know the fee always arrives on the first and is due by the tenth, paying becomes a habit. When the date moves around, so does payment." },
      { type: "h2", text: "Make paying easy" },
      { type: "p", text: "Parents who have to come to school to collect a challan pay later than parents who can print it at home. If your parents pay at the bank, give them a challan they can print, with the amount and due date already on it." },
      { type: "h2", text: "Remind on a schedule, not when you remember" },
      { type: "p", text: "Agree a simple reminder schedule and stick to it. For example:" },
      { type: "ol", items: ["A friendly note a few days before the due date", "A reminder on the day after the due date", "A second reminder about a week later", "A personal call from the office or principal after that"] },
      { type: "p", text: "The point is consistency. When every family gets the same reminders at the same time, nobody feels singled out, and the office is not deciding each month who to chase." },
      { type: "h2", text: "Use the channel parents actually read" },
      { type: "p", text: "Printed notes sent home in school bags often don't arrive. SMS messages are easy to ignore. Most parents in Pakistan read WhatsApp messages within hours. A short, polite WhatsApp message from the school's number is the most reliable way to make sure a parent knows a fee is due." },
      { type: "h2", text: "Get the tone and language right" },
      { type: "p", text: "A reminder should inform, not embarrass. Keep it short: the child's name, the month, the amount due, and how to pay. Write it in the language the parent reads most comfortably. For many families that is Urdu or Roman Urdu, not English. Never share one family's arrears in a group." },
      { type: "tip", text: "Thank parents when they pay after a reminder. It costs nothing and makes the next reminder easier to send." },
      { type: "h2", text: "Keep a record of who was contacted" },
      { type: "p", text: "When two people in the office both remind the same parent on the same day, it feels like harassment. When nobody reminds them because each thought the other had, the fee slips another month. Keep a simple log of who was contacted, when, and how." },
      { type: "h2", text: "Talk personally to the few who are really stuck" },
      { type: "p", text: "Once routine reminders handle most families, the few who remain are usually facing a real difficulty. They deserve a personal conversation, not another automated message. Agreeing an instalment plan is often better for the school than letting arrears grow until the child is withdrawn." },
      { type: "h2", text: "Review the list every week" },
      { type: "p", text: "Ask the owner or principal to look at the outstanding fee total every week, not at the end of the month. Small changes are easier to act on early." },
      { type: "p", text: "Skoolms gives you a live defaulters list, printable bank challans and one-tap WhatsApp reminders in English, Urdu or Roman Urdu, with a log of who was messaged. See [fee management](/features/fee-management/) and [WhatsApp parent alerts](/features/whatsapp-parent-alerts/)." },
    ],
  },
  {
    slug: "choosing-school-management-software-pakistan",
    title: "What to look for in school management software in Pakistan",
    seoTitle: "Choosing School Management Software in Pakistan",
    description:
      "A practical checklist for Pakistani school owners comparing school management software: fees and challans, WhatsApp and Urdu, phones, data ownership, pricing and support.",
    excerpt:
      "Most school software is sold on long feature lists. Here are the questions that actually decide whether it will work in a Pakistani school, and what to ask in every demo.",
    published: "2026-11-27",
    updated: "2026-11-27",
    readingMinutes: 7,
    author: "Skoolms team",
    related: ["fee-management", "whatsapp-parent-alerts", "parent-portal"],
    body: [
      { type: "p", text: "School management software is usually sold on a long list of features. Almost every product has attendance, fees and results, so the list doesn't tell you much. What decides whether software works in a Pakistani school is how it handles the way your school actually runs. Use this checklist when comparing options, including ours." },
      { type: "h2", text: "1. Fees the way Pakistani schools collect them" },
      { type: "p", text: "Fees are where software either saves you money or doesn't. Check that the software can:" },
      { type: "ul", items: ["Set different fees per class, with monthly, quarterly, annual and one-time charges", "Generate invoices for the whole school at once", "Record partial payments, not just paid or unpaid", "Print bank challans with bank, school and parent copies", "Show a defaulters list you can trust on any day of the month"] },
      { type: "h2", text: "2. WhatsApp and Urdu for parents" },
      { type: "p", text: "Most parents read WhatsApp far more reliably than SMS or email. Ask how the software contacts parents, whether messages can be in Urdu or Roman Urdu, and whether there is a per-message charge. Also ask which number the messages come from: parents trust a message from the school's own number." },
      { type: "h2", text: "3. Works on phones and ordinary mobile data" },
      { type: "p", text: "Teachers will mark attendance on their own phones, and many parents only have a phone. Ask to see the software on a mid-range smartphone during the demo, not only on a laptop. Check how it behaves on a slow connection, and whether parents need to install an app or can simply use a browser." },
      { type: "h2", text: "4. Who can see what" },
      { type: "p", text: "A teacher should see their own classes, a parent their own children, and only the office should see everything. Ask how access is controlled, whether your school's data is kept separate from other schools', and whether passwords are stored encrypted." },
      { type: "h2", text: "5. Your data stays yours" },
      { type: "p", text: "Ask directly: who owns the data we enter, and can we get a full copy of it if we leave? A vendor who is vague about this is asking you to depend on them forever. Also ask where the data is hosted and which other services, such as AI tools, receive any of it." },
      { type: "h2", text: "6. Pricing you can predict" },
      { type: "p", text: "Pricing models vary: per student, per user, per module, flat fees, or a share of fee collection. Whatever the model, ask for the total cost for your school for a full year, including:" },
      { type: "ul", items: ["Setup or onboarding fees", "Charges per student, user or module", "Message charges", "Charges for training, support or extra campuses", "What happens to the price when your enrolment grows"] },
      { type: "p", text: "Then ask what you get if you stop paying: is there a notice period, and do you get your data?" },
      { type: "h2", text: "7. Help moving your existing records" },
      { type: "p", text: "Entering hundreds of students and their fee balances is the hardest part of switching. Ask whether the vendor will help move your existing student list and arrears, and how long that usually takes. Read our guide on [moving from paper registers to software](/blog/move-school-from-paper-registers-to-software/) before you start." },
      { type: "h2", text: "8. Exams that fit your board" },
      { type: "p", text: "Schools prepare for different boards, BISE, FBISE, the Karachi boards or Cambridge, and many run monthly tests as well as terms. Check that you can set up your own exam terms and date sheets, rather than being forced into a fixed structure." },
      { type: "h2", text: "9. Real support, in your hours" },
      { type: "p", text: "Ask how you contact support, in which language, and at what times. A problem with fee records at 8 am on the first of the month can't wait for an email reply next week." },
      { type: "h2", text: "10. A demo with your own situation" },
      { type: "p", text: "Don't judge from a polished demo school. Ask the vendor to show you how your own case would work: a class of your size, your fee structure, a parent with two children, a student who paid half. The answers to those questions tell you more than any feature list." },
      { type: "h2", text: "Questions to take to every demo" },
      { type: "ol", items: ["Show me the defaulters list and how I remind a parent.", "Show me marking attendance on a phone.", "What will a school of our size pay in the first year, all in?", "Who owns our data, and how do we get a copy?", "Who will help us move our records, and how long will it take?"] },
      { type: "p", text: "Skoolms is built around these questions. See our [pricing model](/pricing/) and [features](/features/), or [book a demo](/contact/) and ask us all of them." },
    ],
  },
];

export function getPost(slug: string): Post | undefined {
  return POSTS.find((p) => p.slug === slug);
}
