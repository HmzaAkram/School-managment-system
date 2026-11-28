import { Suspense } from "react";
import { Mail, Phone, MapPin, MessageCircle } from "lucide-react";
import PageShell from "@/components/marketing/PageShell";
import PageHero from "@/components/marketing/PageHero";
import DemoForm from "@/components/marketing/DemoForm";
import JsonLd from "@/components/marketing/JsonLd";
import { WhatsAppButton } from "@/components/marketing/Buttons";
import { SITE, publicMarket, siteLocation } from "@/lib/site";
import { pageMetadata, ORG_ID, absoluteUrl } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Book a Demo of Skoolms School Software | Contact",
  description:
    "Book a free demo of Skoolms school management software, or contact our team on WhatsApp or email. Tell us your school, city and number of students.",
  path: "/contact/",
});

export default function ContactPage() {
  const phone = publicMarket().salesPhone;
  return (
    <PageShell>
      <PageHero
        eyebrow="Book a demo"
        title="Book a demo or talk to our team"
        lead="Tell us about your school and we'll show you Skoolms working with your own classes, fees and parents, and send you a quote for your number of students."
        trail={[{ name: "Contact", path: "/contact/" }]}
      />

      <section className="max-w-6xl mx-auto px-6 py-16 grid lg:grid-cols-[1.4fr_1fr] gap-12 items-start">
        <div>
          <h2 className="font-sora font-bold text-2xl text-[#23201B] mb-6">Request a demo</h2>
          {/* useSearchParams (students= from the pricing page) needs a Suspense boundary in a static export. */}
          <Suspense fallback={<div className="h-[640px] rounded-3xl bg-white border border-[#EBE5D9]" />}>
            <DemoForm />
          </Suspense>
        </div>

        <aside className="space-y-6" aria-labelledby="contact-details">
          <h2 id="contact-details" className="font-sora font-bold text-2xl text-[#23201B]">Contact details</h2>
          <ul className="space-y-4">
            <li className="flex gap-4 rounded-2xl bg-white border border-[#EBE5D9] p-5">
              <Mail size={20} aria-hidden="true" className="text-[#7A5A17] mt-0.5" />
              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-[#5C564D]">Email</p>
                <a href={`mailto:${SITE.email}`} className="font-medium text-[#23201B] hover:underline">{SITE.email}</a>
              </div>
            </li>
            {phone && (
              <li className="flex gap-4 rounded-2xl bg-white border border-[#EBE5D9] p-5">
                <Phone size={20} aria-hidden="true" className="text-[#7A5A17] mt-0.5" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wide text-[#5C564D]">Phone / WhatsApp</p>
                  <a href={`tel:${phone.replace(/[^\d+]/g, "")}`} className="font-medium text-[#23201B] hover:underline">{phone}</a>
                </div>
              </li>
            )}
            <li className="flex gap-4 rounded-2xl bg-white border border-[#EBE5D9] p-5">
              <MapPin size={20} aria-hidden="true" className="text-[#7A5A17] mt-0.5" />
              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-[#5C564D]">Location</p>
                <p className="font-medium text-[#23201B]">{siteLocation()}</p>
              </div>
            </li>
          </ul>

          {phone && (
            <div className="rounded-3xl bg-[#23201B] text-white p-7">
              <MessageCircle size={28} aria-hidden="true" className="text-[#D4A843]" />
              <h3 className="mt-3 font-sora font-bold text-xl">Prefer WhatsApp?</h3>
              <p className="mt-2 text-[#D9D4CC]">Send us a message and we&apos;ll reply on WhatsApp.</p>
              <div className="mt-5">
                <WhatsAppButton />
              </div>
            </div>
          )}
        </aside>
      </section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          url: absoluteUrl("/contact/"),
          name: "Contact Skoolms",
          about: { "@id": ORG_ID },
        }}
      />
    </PageShell>
  );
}
