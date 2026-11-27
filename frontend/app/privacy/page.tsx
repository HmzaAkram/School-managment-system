import LegalPage from "@/components/landing/LegalPage";
import { SITE } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

// LEGAL REVIEW: plain-language draft, not yet reviewed by a lawyer. See components/landing/LegalPage.tsx.

export const metadata = pageMetadata({
  title: "Privacy Policy | Skoolms",
  description:
    "How Skoolms collects, uses and protects school, student, parent and staff data, including how student records are kept separate and who can see them.",
  path: "/privacy/",
});

const analyticsOn = Boolean(process.env.NEXT_PUBLIC_GA4_ID);

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="27 November 2026" path="/privacy/">
      <p>
        This policy explains what information Skoolms (&quot;we&quot;, &quot;us&quot;) handles, why, and how it is protected.
        Skoolms is used by schools. Each school decides what information about its students, parents and staff it
        puts into Skoolms; we store and process that information on the school&apos;s behalf.
      </p>

      <h2>1. Information schools put into Skoolms</h2>
      <ul>
        <li>Students: name, class, attendance, fees and payments, exam marks and results, diaries and assignments.</li>
        <li>Parents and guardians: name and phone number, used for school messages.</li>
        <li>Staff: name, contact details, subjects, timetable, attendance and salary records.</li>
        <li>User accounts: name, email address and password. Passwords are stored encrypted (hashed); we cannot read them.</li>
      </ul>

      <h2>2. Information from this website</h2>
      <ul>
        <li>
          The contact form does not store anything on our servers. It opens WhatsApp or your email app with your
          message, and we receive what you choose to send.
        </li>
        {analyticsOn ? (
          <li>
            On our public website (not inside the school portals) we use Google Analytics to count visits and see which pages
            are useful. It sets cookies and receives your IP address and the pages you view. We don&apos;t use advertising cookies.
          </li>
        ) : (
          <li>We do not use advertising or analytics cookies.</li>
        )}
        <li>When you sign in, your browser keeps a sign-in token so you stay logged in. Signing out removes it.</li>
        <li>Like most websites, our hosting provider keeps short-term server logs (such as IP address and pages requested) for security.</li>
      </ul>

      <h2>3. How the information is used</h2>
      <ul>
        <li>To run Skoolms for the school: records, attendance, fees, results, reports and portals.</li>
        <li>To prepare WhatsApp messages to parents. These open on the school staff member&apos;s phone and are sent from the school&apos;s own WhatsApp account.</li>
        <li>To support the school and fix problems.</li>
      </ul>
      <p>We do not sell personal information, and we do not use it for advertising.</p>

      <h2>4. AI assistant</h2>
      <p>
        When a user asks the AI assistant a question, the question and the school records needed to answer it are
        sent to Google&apos;s Gemini API, which writes the answer. The assistant only uses records that user is already
        allowed to see.
      </p>

      <h2>5. Who else handles the information</h2>
      <ul>
        <li>Our hosting provider, which stores the database and runs the servers.</li>
        <li>Google, for AI assistant answers (see section 4).</li>
        <li>WhatsApp, for messages the school chooses to send.</li>
        <li>Authorities, only where the law requires it.</li>
      </ul>

      <h2>6. Security</h2>
      <ul>
        <li>All traffic uses encrypted HTTPS connections.</li>
        <li>Each school can only see its own data, and each user only sees what their role allows.</li>
        <li>Passwords are hashed, never stored in plain text.</li>
      </ul>

      <h2>7. How long we keep it</h2>
      <p>
        We keep a school&apos;s data while it uses Skoolms. When a school leaves, it can ask for a copy first. We then
        delete its data within 90 days, unless the law requires us to keep part of it longer.
      </p>

      <h2>8. Protecting student data</h2>
      <p>
        Most students are children, so their information needs extra care. We handle it on these principles:
      </p>
      <ul>
        <li>We use student information only to run Skoolms for their school, never for advertising, profiling or selling.</li>
        <li>Students and parents see only their own records. Teachers see only the classes they teach.</li>
        <li>Parents&apos; phone numbers are used only for messages the school chooses to send.</li>
        <li>We collect only what the school needs to run attendance, fees, exams and communication.</li>
        <li>Schools should only enter student information they are allowed to collect, and tell parents that records are kept digitally.</li>
      </ul>

      <h2>9. Students and parents: seeing or correcting records</h2>
      <p>
        Student and parent information is entered and managed by the school. To see, correct or remove it, please
        contact the school first. If the school cannot help, contact us and we will work with the school on your request.
      </p>

      <h2>10. Changes</h2>
      <p>
        We may update this policy. If a change is significant, we will tell schools before it takes effect. The date
        at the top shows the latest version.
      </p>

      <h2>11. Contact</h2>
      <p>
        Privacy questions or requests: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
      </p>
    </LegalPage>
  );
}
