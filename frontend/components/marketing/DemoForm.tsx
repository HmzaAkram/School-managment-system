"use client";

import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Send } from "lucide-react";
import { SITE, demoWhatsAppLink, publicMarket } from "@/lib/site";

/**
 * Book-a-demo form. There is no backend endpoint for enquiries yet, so a valid
 * submission is handed to WhatsApp (or the email app when this market has no
 * sales number) with every field filled in.
 *
 * Spam protection:
 * - a hidden "website" field that people never fill in (bots do), and
 * - a minimum time on the page before submitting.
 * A submission that trips either is silently shown the thank-you screen.
 */

type Fields = { name: string; school: string; city: string; students: string; phone: string; email: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;

const MIN_SECONDS = 3;

function validate(f: Fields): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 2) e.name = "Please enter your name.";
  if (f.school.trim().length < 2) e.school = "Please enter your school's name.";
  if (f.city.trim().length < 2) e.city = "Please enter your city.";
  const n = Number(f.students);
  if (!f.students || !Number.isFinite(n) || n < 1 || n > 50000) e.students = "Please enter the number of students (a number).";
  const digits = f.phone.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 15) e.phone = "Please enter a phone or WhatsApp number, e.g. 0300 1234567.";
  if (f.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) e.email = "Please check the email address.";
  return e;
}

export default function DemoForm() {
  const params = useSearchParams();
  const [fields, setFields] = useState<Fields>({
    name: "", school: "", city: "", students: params.get("students") ?? "", phone: "", email: "", message: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState<null | "whatsapp" | "email" | "quiet">(null);
  const [honeypot, setHoneypot] = useState("");
  const startedAt = useRef(Date.now());
  const summaryRef = useRef<HTMLDivElement>(null);
  const thanksRef = useRef<HTMLDivElement>(null);

  useEffect(() => { if (sent) thanksRef.current?.focus(); }, [sent]);

  const set = (k: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setFields((p) => ({ ...p, [k]: e.target.value }));

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const tooFast = (Date.now() - startedAt.current) / 1000 < MIN_SECONDS;
    if (honeypot || tooFast) { setSent("quiet"); return; }

    const errs = validate(fields);
    setErrors(errs);
    if (Object.keys(errs).length) {
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }

    const text = [
      "Hello Skoolms Team, I'd like to book a demo.",
      "",
      `Name: ${fields.name}`,
      `School: ${fields.school}`,
      `City: ${fields.city}`,
      `Students: ${fields.students}`,
      `Phone/WhatsApp: ${fields.phone}`,
      fields.email ? `Email: ${fields.email}` : "",
      fields.message ? `\n${fields.message}` : "",
    ].filter(Boolean).join("\n");

    const wa = demoWhatsAppLink(text);
    const href = wa ?? `mailto:${SITE.email}?subject=${encodeURIComponent(`Demo request: ${fields.school}`)}&body=${encodeURIComponent(text)}`;
    window.open(href, "_blank", "noopener,noreferrer");
    setSent(wa ? "whatsapp" : "email");
  };

  if (sent) {
    return (
      <div ref={thanksRef} tabIndex={-1} role="status" className="rounded-3xl bg-[#EAF5EE] border border-[#CBE6D5] p-10 text-center outline-none">
        <CheckCircle2 size={48} aria-hidden="true" className="mx-auto text-[#1B7F4B]" />
        <h2 className="mt-4 font-sora font-bold text-2xl text-[#23201B]">Thank you{fields.name ? `, ${fields.name.split(" ")[0]}` : ""}!</h2>
        {sent === "quiet" ? (
          <p className="mt-3 text-[#3D382F]">We&apos;ve received your request and will be in touch.</p>
        ) : (
          <>
            <p className="mt-3 text-[#3D382F] leading-relaxed">
              Your details are ready in {sent === "whatsapp" ? "WhatsApp" : "your email app"}.{" "}
              <strong>Press send there</strong> and we&apos;ll reply to arrange your demo.
            </p>
            <p className="mt-4 text-sm text-[#4A453E]">
              Nothing opened? Message us on {publicMarket().salesPhone ?? SITE.email} or email{" "}
              <a className="underline" href={`mailto:${SITE.email}`}>{SITE.email}</a>.
            </p>
          </>
        )}
      </div>
    );
  }

  const errorIds = Object.keys(errors) as (keyof Fields)[];
  const input = "w-full px-4 py-3 rounded-xl border bg-white text-[#23201B] text-base placeholder:text-[#8A847A] focus:outline-none focus:ring-2 focus:ring-[#A37C27]/40 focus:border-[#A37C27]";
  const field = (k: keyof Fields, label: string, props: React.InputHTMLAttributes<HTMLInputElement>, required = true) => (
    <div>
      <label htmlFor={`demo-${k}`} className="block text-sm font-semibold text-[#3D382F] mb-1.5">
        {label} {required ? <span aria-hidden="true" className="text-[#A3352B]">*</span> : <span className="font-normal text-[#5C564D]">(optional)</span>}
      </label>
      <input
        id={`demo-${k}`}
        name={k}
        value={fields[k]}
        onChange={set(k)}
        required={required}
        aria-invalid={errors[k] ? true : undefined}
        aria-describedby={errors[k] ? `demo-${k}-error` : undefined}
        className={`${input} ${errors[k] ? "border-[#A3352B]" : "border-[#D9D4CC]"}`}
        {...props}
      />
      {errors[k] && <p id={`demo-${k}-error`} className="mt-1.5 text-sm text-[#A3352B]">{errors[k]}</p>}
    </div>
  );

  return (
    <form onSubmit={onSubmit} noValidate className="relative overflow-hidden rounded-3xl bg-white border border-[#EBE5D9] shadow-[0_8px_32px_rgba(0,0,0,0.05)] p-7 md:p-9 space-y-5">
      {errorIds.length > 0 && (
        <div ref={summaryRef} tabIndex={-1} role="alert" className="rounded-xl bg-[#FBEDEA] border border-[#F0C9C2] p-4 text-sm text-[#7A2A21] outline-none">
          Please fix {errorIds.length === 1 ? "1 field" : `${errorIds.length} fields`} below.
        </div>
      )}

      <div className="grid sm:grid-cols-2 gap-5">
        {field("name", "Your name", { type: "text", autoComplete: "name" })}
        {field("school", "School name", { type: "text", autoComplete: "organization" })}
        {field("city", "City", { type: "text", autoComplete: "address-level2" })}
        {field("students", "Number of students", { type: "number", inputMode: "numeric", min: 1 })}
        {field("phone", "Phone / WhatsApp", { type: "tel", autoComplete: "tel", placeholder: "0300 1234567" })}
        {field("email", "Email", { type: "email", autoComplete: "email" }, false)}
      </div>

      <div>
        <label htmlFor="demo-message" className="block text-sm font-semibold text-[#3D382F] mb-1.5">
          Anything we should know? <span className="font-normal text-[#5C564D]">(optional)</span>
        </label>
        <textarea id="demo-message" name="message" rows={4} value={fields.message} onChange={set("message")} className={`${input} border-[#D9D4CC] resize-y`} />
      </div>

      {/* Honeypot: hidden from people and screen readers; bots fill it in. */}
      <div aria-hidden="true" className="absolute -left-[9999px] w-px h-px overflow-hidden">
        <label htmlFor="demo-website">Website</label>
        <input id="demo-website" name="website" type="text" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
      </div>

      <button type="submit" className="w-full py-4 rounded-full bg-[#23201B] hover:bg-[#3D382F] text-white font-bold text-base transition-colors inline-flex items-center justify-center gap-2">
        <Send size={18} aria-hidden="true" /> {demoWhatsAppLink() ? "Send request on WhatsApp" : "Send request by email"}
      </button>
      <p className="text-xs text-[#5C564D] text-center">
        We use these details only to arrange your demo. See our <a href="/privacy/" className="underline">Privacy Policy</a>.
      </p>
    </form>
  );
}
