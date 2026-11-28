import { Lock, Smartphone, MessageCircle, Users, ArrowUpRight } from "lucide-react";
import Link from "next/link";
// Server component: content rises in with CSS (.sk-reveal), no JavaScript.

// Only things that are true of the product today.
const trustItems = [
  { icon: <Lock size={20} aria-hidden="true" />, label: "Encrypted HTTPS" },
  { icon: <Smartphone size={20} aria-hidden="true" />, label: "Works on any phone" },
  { icon: <MessageCircle size={20} aria-hidden="true" />, label: "Urdu & Roman Urdu messages" },
  { icon: <Users size={20} aria-hidden="true" />, label: "Each school's data kept separate" },
];

export default function FinalCTA() {
return (
    <section
      id="final-cta"
      className="py-24 md:py-36 relative overflow-hidden animate-gradient-shift"
    >
      {/* Decorative blobs for depth */}
      <div className="absolute top-0 left-0 w-72 h-72 rounded-full opacity-20 pointer-events-none blur-3xl"
        style={{ background: "#ffffff" }} />
      <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full opacity-15 pointer-events-none blur-3xl"
        style={{ background: "#D4A843" }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full opacity-10 pointer-events-none blur-3xl"
        style={{ background: "#A37C27" }} />

      {/* Subtle grid pattern overlay */}
      <div className="absolute inset-0 opacity-10 pointer-events-none"
        style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.4) 1px,transparent 1px)", backgroundSize: "24px 24px" }} />

      <div className="sk-reveal max-w-4xl mx-auto px-6 relative z-10 text-center flex flex-col items-center">

        <h2
          id="cta-headline"
          className="font-sora font-extrabold text-[#23201B] leading-tight mb-6"
          style={{ fontSize: "clamp(2.5rem,5vw,4.5rem)" }}
        >
          Your School Deserves Better.<br />
          <span className="text-[#3D382F]">Let&apos;s Get Started.</span>
        </h2>

        <p
          id="cta-sub"
          className="text-lg md:text-xl text-[#23201B] font-sans max-w-2xl mb-12 leading-relaxed"
        >
          See it working with your own classes, fees and parents.
          No IT team required.
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto mb-16">
          <Link
            href="/contact/"
            className="cta-btn w-full sm:w-auto px-8 py-4 rounded-full bg-white font-bold text-lg shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all inline-flex items-center justify-center gap-2 text-[#23201B]"
          >
            Book a free demo
            <ArrowUpRight size={16} aria-hidden="true" className="opacity-70" />
          </Link>
          <Link
            href="/pricing/"
            className="cta-btn w-full sm:w-auto px-8 py-4 rounded-full border-2 border-[#23201B]/60 text-[#23201B] font-bold text-lg hover:bg-white/30 transition-all group inline-flex items-center justify-center"
          >
            See how pricing works{" "}
            <span aria-hidden="true" className="inline-block group-hover:translate-x-1 transition-transform ml-1">→</span>
          </Link>
        </div>

        {/* Trust items */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 text-[#23201B] text-sm font-semibold w-full max-w-3xl">
          {trustItems.map((item, i) => (
            <div key={i} className="cta-trust flex flex-col items-center gap-2 px-4 py-3 rounded-2xl bg-white/25 border border-white/40">
              <span className="text-[#3D382F]">{item.icon}</span>
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
