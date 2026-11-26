/**
 * Everything the Pakistan ad says, in one place.
 *
 * Scene lengths are in frames (30 per second). If your voice-over for a scene
 * runs longer, raise that scene's `frames` and re-render; the rest moves along.
 * SCRIPT-PAKISTAN.md lists the same lines with their start times.
 */

export const TRANSITION_FRAMES = 15;

export const PK = {
  school: "Greenwood International School",
  schoolInitials: "GIS",
  /** The sales WhatsApp number shown at the end (same as the website's Pakistan number). */
  salesPhone: "+92 315 2123010",

  /** Exactly what Parent Alerts produced for the first defaulter in the demo (Urdu). */
  feeReminderUrdu: [
    "محترم Zahid Rehman،",
    "Greenwood International School کی جانب سے یاد دہانی:",
    "Fatima Rehman (Grade 11 · B) کی فیس PKR 40,200 ابھی تک ادا نہیں ہوئی۔",
    "براہ کرم جلد از جلد اسکول آفس یا بینک میں جمع کروا دیں۔ اگر آپ فیس ادا کر چکے ہیں تو اس پیغام کو نظر انداز کر دیں۔",
    "شکریہ",
  ],
  /** The same reminder in English (used on the "no app needed" scene). */
  feeReminderEnglish: [
    "Dear Zahid Rehman,",
    "This is a reminder from Greenwood International School.",
    "Fatima Rehman (Grade 11 · B) has unpaid fees of PKR 40,200.",
    "Please pay at the school office or bank at your earliest convenience. If you have already paid, please ignore this message.",
    "Thank you.",
  ],
  /** The absence alert for the first absent child, in Roman Urdu. */
  absenceRomanUrdu: [
    "Assalam-o-Alaikum Khalid Javed,",
    "Greenwood International School se itla: Laiba Javed (Grade 10 · B) aaj (23 Nov 2026) school se ghair hazir hain.",
    "Agar aap ko is ka ilm nahi hai to barah-e-karam school se rabta karein.",
    "Shukriya",
  ],
};

export type SceneId = "hook" | "problems" | "reveal" | "fees" | "absence" | "everything" | "noApp" | "cta";

export const PK_SCENES: { id: SceneId; frames: number; voEnglish: string; voUrdu: string }[] = [
  {
    id: "hook",
    frames: 180,
    voEnglish: "Paper registers. Unpaid fees. Endless phone calls. Every month, the same story.",
    voUrdu: "رجسٹر، بقایا فیسیں، اور نہ ختم ہونے والی فون کالز۔ ہر مہینے وہی کہانی۔",
  },
  {
    id: "problems",
    frames: 240,
    voEnglish: "Chasing defaulters by hand. Parents who hear about absences too late. And software the staff never use.",
    voUrdu:
      "ڈیفالٹرز کے پیچھے خود بھاگنا، والدین کو بچے کی غیر حاضری کا دیر سے پتا چلنا، اور ایسا سافٹ ویئر جو اسٹاف کبھی استعمال ہی نہیں کرتا۔",
  },
  {
    id: "reveal",
    frames: 165,
    voEnglish: "Meet Skoolms: school management that works on WhatsApp.",
    voUrdu: "پیش ہے اسکولمز: اسکول مینجمنٹ جو واٹس ایپ پر چلتا ہے۔",
  },
  {
    id: "fees",
    frames: 405,
    voEnglish:
      "See every family with overdue fees, and exactly how much. One tap opens a polite reminder in WhatsApp: Urdu, Roman Urdu or English. And Skoolms remembers who was reminded.",
    voUrdu:
      "ایک نظر میں دیکھیں کس کی فیس باقی ہے اور کتنی۔ ایک ٹیپ پر واٹس ایپ میں شائستہ یاد دہانی تیار، اردو، رومن اردو یا انگریزی میں۔ اور اسکولمز یاد رکھتا ہے کہ کس کو یاد دہانی بھیجی جا چکی ہے۔",
  },
  {
    id: "absence",
    frames: 345,
    voEnglish:
      "Mark attendance, then tap Tell parents. Every absent child's family gets a message the same morning, with the parent's number already filled in.",
    voUrdu:
      "حاضری لگائیں، پھر ٹیل پیرنٹس دبائیں۔ ہر غیر حاضر بچے کے والدین کو اسی صبح پیغام مل جاتا ہے، اور نمبر پہلے سے درج ہوتا ہے۔",
  },
  {
    id: "everything",
    frames: 375,
    voEnglish:
      "And everything else your school runs on: a live dashboard, monthly fee invoices, exams and results, and complete student records.",
    voUrdu:
      "اور وہ سب کچھ جس پر آپ کا اسکول چلتا ہے: لائیو ڈیش بورڈ، ماہانہ فیس انوائس، امتحانات اور نتائج، اور طلبہ کا مکمل ریکارڈ۔",
  },
  {
    id: "noApp",
    frames: 225,
    voEnglish: "Parents don't need an app or a password. If they have WhatsApp, they're connected.",
    voUrdu: "والدین کو کسی ایپ یا پاس ورڈ کی ضرورت نہیں۔ واٹس ایپ ہے، تو وہ جڑے ہوئے ہیں۔",
  },
  {
    id: "cta",
    frames: 270,
    voEnglish: "Skoolms. Less chasing, more teaching. Book your free demo today, on WhatsApp.",
    voUrdu: "اسکولمز۔ پیچھا کم، پڑھائی زیادہ۔ آج ہی واٹس ایپ پر اپنا مفت ڈیمو بک کریں۔",
  },
];

/** Total length after the cross-fades overlap neighbouring scenes. */
export const PK_DURATION =
  PK_SCENES.reduce((sum, s) => sum + s.frames, 0) - TRANSITION_FRAMES * (PK_SCENES.length - 1);

/** When each scene starts in the finished video (frames). */
export const PK_STARTS = PK_SCENES.map((_, i) =>
  PK_SCENES.slice(0, i).reduce((sum, s) => sum + s.frames, 0) - TRANSITION_FRAMES * i,
);
