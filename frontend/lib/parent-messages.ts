/**
 * Ready-to-send messages for parents (fee reminders, absence alerts).
 *
 * Staff send these from their own WhatsApp, so the wording must be polite,
 * short, and in the language the parent actually reads. Which languages a
 * school is offered comes from its country pack (`message_languages`).
 */

export type MessageLanguage = "en" | "ur" | "ur-Latn" | "ar";

export const MESSAGE_LANGUAGES: Record<MessageLanguage, { label: string; native: string; dir: "ltr" | "rtl" }> = {
  en: { label: "English", native: "English", dir: "ltr" },
  ur: { label: "Urdu", native: "اردو", dir: "rtl" },
  "ur-Latn": { label: "Roman Urdu", native: "Roman Urdu", dir: "ltr" },
  ar: { label: "Arabic", native: "العربية", dir: "rtl" },
};

export function isMessageLanguage(value: unknown): value is MessageLanguage {
  return typeof value === "string" && value in MESSAGE_LANGUAGES;
}

export interface FeeReminderInput {
  school: string;
  student: string;
  className?: string | null;
  parent?: string | null;
  /** Already formatted, e.g. "PKR 7,700". */
  amount: string;
  months?: string[];
}

export interface AbsenceInput {
  school: string;
  student: string;
  className?: string | null;
  parent?: string | null;
  /** ISO date (YYYY-MM-DD) of the absence. */
  date: string;
  isToday: boolean;
  absencesThisMonth: number;
}

const withClass = (student: string, className?: string | null) =>
  className ? `${student} (${className})` : student;

function formatDate(iso: string, lang: MessageLanguage): string {
  const d = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(d.getTime())) return iso;
  if (lang === "ur" || lang === "ar") {
    // Numeric dates read cleanly inside right-to-left text.
    const dd = String(d.getDate()).padStart(2, "0");
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    return `${dd}-${mm}-${d.getFullYear()}`;
  }
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

export function feeReminderMessage(lang: MessageLanguage, m: FeeReminderInput): string {
  const who = withClass(m.student, m.className);
  const months = (m.months ?? []).filter(Boolean).join(", ");

  switch (lang) {
    case "ur":
      return [
        `محترم ${m.parent || "والدین"}،`,
        `${m.school} کی جانب سے یاد دہانی:`,
        `${who} کی فیس ${m.amount} ابھی تک ادا نہیں ہوئی۔`,
        ...(months ? [`(${months})`] : []),
        "براہ کرم جلد از جلد اسکول آفس یا بینک میں جمع کروا دیں۔ اگر آپ فیس ادا کر چکے ہیں تو اس پیغام کو نظر انداز کر دیں۔",
        "شکریہ",
      ].join("\n");
    case "ur-Latn":
      return [
        `Assalam-o-Alaikum ${m.parent || "Mohtaram Walidain"},`,
        `${m.school} ki taraf se yaad dehani:`,
        `${who} ki fee ${m.amount} abhi tak jama nahi hui${months ? ` (${months})` : ""}.`,
        "Barah-e-karam jald az jald school office ya bank mein jama karwa dein. Agar aap fee jama karwa chuke hain to is message ko nazar andaz kar dein.",
        "Shukriya",
      ].join("\n");
    case "ar":
      return [
        `ولي الأمر الكريم${m.parent ? ` ${m.parent}` : ""}،`,
        `تذكير من ${m.school}:`,
        `يوجد مبلغ مستحق قدره ${m.amount} على الطالب/ة ${who}${months ? ` عن ${months}` : ""}.`,
        "يرجى السداد في أقرب وقت ممكن. إذا تم السداد بالفعل، يرجى تجاهل هذه الرسالة.",
        "شكراً لكم",
      ].join("\n");
    default:
      return [
        `Dear ${m.parent || "Parent"},`,
        `This is a reminder from ${m.school}.`,
        `${who} has unpaid fees of ${m.amount}${months ? ` for ${months}` : ""}.`,
        "Please pay at the school office or bank at your earliest convenience. If you have already paid, please ignore this message.",
        "Thank you.",
      ].join("\n");
  }
}

export function absenceMessage(lang: MessageLanguage, m: AbsenceInput): string {
  const who = withClass(m.student, m.className);
  const date = formatDate(m.date, lang);
  const repeat = m.absencesThisMonth > 1;

  switch (lang) {
    case "ur":
      return [
        `محترم ${m.parent || "والدین"}،`,
        m.isToday
          ? `${m.school} سے اطلاع: ${who} آج (${date}) اسکول سے غیر حاضر ہیں۔`
          : `${m.school} سے اطلاع: ${who} ${date} کو اسکول سے غیر حاضر رہے۔`,
        ...(repeat ? [`اس ماہ کل ${m.absencesThisMonth} غیر حاضریاں ہو چکی ہیں۔`] : []),
        "اگر آپ کو اس کا علم نہیں تو براہ کرم اسکول سے رابطہ کریں۔",
        "شکریہ",
      ].join("\n");
    case "ur-Latn":
      return [
        `Assalam-o-Alaikum ${m.parent || "Mohtaram Walidain"},`,
        m.isToday
          ? `${m.school} se itla: ${who} aaj (${date}) school se ghair hazir hain.`
          : `${m.school} se itla: ${who} ${date} ko school se ghair hazir rahe.`,
        ...(repeat ? [`Is mahine kul ${m.absencesThisMonth} ghair haziriyan ho chuki hain.`] : []),
        "Agar aap ko is ka ilm nahi hai to barah-e-karam school se rabta karein.",
        "Shukriya",
      ].join("\n");
    case "ar":
      return [
        `ولي الأمر الكريم${m.parent ? ` ${m.parent}` : ""}،`,
        m.isToday
          ? `نود إعلامكم بأن الطالب/ة ${who} غائب/ة اليوم (${date}) عن ${m.school}.`
          : `نود إعلامكم بأن الطالب/ة ${who} كان/ت غائباً/ة بتاريخ ${date} عن ${m.school}.`,
        ...(repeat ? [`عدد أيام الغياب هذا الشهر: ${m.absencesThisMonth}.`] : []),
        "إذا لم تكونوا على علم بذلك، يرجى التواصل مع المدرسة.",
        "شكراً لكم",
      ].join("\n");
    default:
      return [
        `Dear ${m.parent || "Parent"},`,
        m.isToday
          ? `${who} was marked absent at ${m.school} today (${date}).`
          : `${who} was marked absent at ${m.school} on ${date}.`,
        ...(repeat ? [`That makes ${m.absencesThisMonth} absences this month.`] : []),
        "If you were not aware of this, please contact the school.",
        "Thank you.",
      ].join("\n");
  }
}
