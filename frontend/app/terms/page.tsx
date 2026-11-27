import Link from "next/link";
import LegalPage from "@/components/landing/LegalPage";
import { SITE } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

// LEGAL REVIEW: plain-language draft, not yet reviewed by a lawyer. See components/landing/LegalPage.tsx.

export const metadata = pageMetadata({
  title: "Terms of Service | Skoolms",
  description:
    "The terms that apply to schools using Skoolms and to their staff, students and parents: accounts, school data, WhatsApp messages, fees and liability.",
  path: "/terms/",
});

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Service" updated="27 November 2026" path="/terms/">
      <p>
        These terms apply to everyone who uses Skoolms (&quot;we&quot;, &quot;us&quot;): the school that signs up, and the
        administrators, teachers, students and parents who use its portals. By using Skoolms you agree to them. If you
        use Skoolms on behalf of a school, you confirm you are allowed to accept these terms for that school.
      </p>

      <h2>1. The service</h2>
      <p>
        Skoolms is online school management software. It covers student and staff records, attendance, fees and bank
        challans, exams and results, notices and diaries, reports, and an AI assistant. We may improve, change or
        remove features over time.
      </p>

      <h2>2. Accounts</h2>
      <ul>
        <li>The school decides who gets an account and what role they have.</li>
        <li>Keep your password private. Tell your school or us straight away if you think someone else has used your account.</li>
        <li>The school is responsible for what happens under its users&apos; accounts.</li>
      </ul>

      <h2>3. Your school&apos;s data</h2>
      <ul>
        <li>The data a school enters (students, parents, staff, fees, results and so on) belongs to the school.</li>
        <li>The school allows us to store and process that data only to run Skoolms for it.</li>
        <li>
          The school is responsible for having the right to enter this data, and for having parents&apos; and staff
          members&apos; permission to contact them.
        </li>
        <li>How we handle this data is explained in our <Link href="/privacy">Privacy Policy</Link>.</li>
      </ul>

      <h2>4. WhatsApp messages</h2>
      <p>
        Skoolms prepares messages (fee reminders, absence alerts and similar) and opens them in WhatsApp on the school
        staff member&apos;s own phone. The school sends them from its own WhatsApp account, and is responsible for
        their content and for following WhatsApp&apos;s terms.
      </p>

      <h2>5. AI assistant</h2>
      <p>
        The AI assistant answers questions using your school&apos;s records. Its answers can be wrong or incomplete.
        Check anything important, such as fees owed or results, before acting on it.
      </p>

      <h2>6. Acceptable use</h2>
      <ul>
        <li>Don&apos;t try to access another school&apos;s data or accounts that aren&apos;t yours.</li>
        <li>Don&apos;t attack, overload or reverse-engineer the service.</li>
        <li>Don&apos;t use Skoolms to send spam or unlawful content.</li>
      </ul>
      <p>We may suspend an account that breaks these rules.</p>

      <h2>7. Fees</h2>
      <p>
        Prices and payment terms are set out in the written agreement between Skoolms and each school. If that
        agreement and these terms disagree, the agreement wins.
      </p>

      <h2>8. Availability</h2>
      <p>
        We work to keep Skoolms running and your data safe, but we can&apos;t promise it will never be interrupted.
        We may take it offline briefly for maintenance and will try to do so outside school hours.
      </p>

      <h2>9. Ending the service</h2>
      <p>
        A school can stop using Skoolms as set out in its agreement. Before an account is closed, the school can ask us
        for a copy of its data. After closing, we delete the school&apos;s data as described in the Privacy Policy.
      </p>

      <h2>10. Liability</h2>
      <p>
        As far as the law allows, we are not responsible for indirect losses, such as lost income or lost data that
        could have been backed up. Our total liability to a school is limited to the fees that school paid us in the
        three months before the claim.
      </p>

      <h2>11. Law</h2>
      <p>These terms are governed by the laws of Pakistan.</p>

      <h2>12. Changes</h2>
      <p>
        We may update these terms. If a change is significant, we will tell schools before it takes effect. The date
        at the top shows the latest version.
      </p>

      <h2>13. Contact</h2>
      <p>
        Questions about these terms: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
      </p>
    </LegalPage>
  );
}
