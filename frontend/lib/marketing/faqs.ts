/**
 * Questions schools ask before buying. Used on /faq/ (with FAQPage JSON-LD)
 * and as a preview on the home page.
 *
 * TODO (owner): confirm the answers marked "confirm" match how you actually
 * run setup, training and support before relying on them in sales.
 */

export interface Faq {
  q: string;
  a: string;
  /** Shown in the home page preview. */
  home?: boolean;
}

export interface FaqGroup {
  title: string;
  items: Faq[];
}

export const FAQ_GROUPS: FaqGroup[] = [
  {
    title: "Getting started",
    items: [
      {
        q: "How long does it take to set up Skoolms for our school?",
        // confirm
        a: "Setup is done together with our team: your classes, sections, subjects, fee structures, staff and students. How long it takes depends mostly on how your current records are kept. A student list in Excel goes faster than paper registers. We agree a timeline with you during the demo.",
        home: true,
      },
      {
        q: "Can you move our existing records into Skoolms?",
        // confirm
        a: "Yes. Send us your current student list, fee structure and staff list in whatever form you have them, such as Excel files or registers, and our team helps get them into Skoolms during setup.",
        home: true,
      },
      {
        q: "Do our staff get training?",
        // confirm
        a: "Yes. We walk your office staff and teachers through the parts of Skoolms they will use. Most daily tasks, like marking attendance or recording a fee payment, take a few taps.",
      },
      {
        q: "What devices do we need?",
        a: "Any phone, tablet or computer with a modern web browser. There is nothing to install. Teachers can mark attendance from their own phones.",
      },
    ],
  },
  {
    title: "Pricing",
    items: [
      {
        q: "How is Skoolms priced?",
        a: "There is a one-time setup fee, then a monthly charge for each enrolled student. A small school pays less than a large one, and the cost grows only as your school grows. Ask for a quote with your number of students.",
        home: true,
      },
      {
        q: "Are there extra charges for WhatsApp messages?",
        a: "Skoolms doesn't charge per message. Messages are sent from your school's own WhatsApp account, like any other message you send.",
      },
    ],
  },
  {
    title: "Data and security",
    items: [
      {
        q: "Is our school's data safe?",
        a: "All connections use encrypted HTTPS. Each school's data is kept separate, and every user sees only what their role allows: teachers see their own classes, parents see only their own children. Passwords are stored encrypted, never in plain text.",
        home: true,
      },
      {
        q: "Who owns the data we put into Skoolms?",
        a: "Your school does. We store and process it only to run Skoolms for you, and you can ask for a copy of it at any time.",
      },
      {
        q: "Does Skoolms use AI on our data?",
        a: "Only when someone uses the AI assistant. Then the question and the records needed to answer it are sent to Google's Gemini service to write the answer. Nothing else is sent, and the assistant only uses records that user is already allowed to see.",
      },
    ],
  },
  {
    title: "Using Skoolms",
    items: [
      {
        q: "Does Skoolms support Urdu?",
        a: "WhatsApp messages to parents can be sent in English, Urdu or Roman Urdu. The Skoolms screens themselves are in English.",
        home: true,
      },
      {
        q: "Does it work offline or on a slow connection?",
        a: "Skoolms needs an internet connection; there is no offline mode. The pages are kept light so they work on ordinary mobile data, and attendance for a class takes only a moment to save.",
        home: true,
      },
      {
        q: "Do parents need to install an app?",
        a: "No. Parents receive reminders and alerts on WhatsApp, and can sign in to the parent portal from any phone browser.",
      },
      {
        q: "What support do we get?",
        // confirm
        a: "You can reach our team on WhatsApp and by email. We help with setup questions, fixing mistakes in records and anything that isn't working.",
      },
    ],
  },
];

export const ALL_FAQS: Faq[] = FAQ_GROUPS.flatMap((g) => g.items);
export const HOME_FAQS: Faq[] = ALL_FAQS.filter((f) => f.home);
