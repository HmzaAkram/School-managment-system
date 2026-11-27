import { PrimaryButton, WhatsAppButton } from "@/components/marketing/Buttons";

/** Closing call to action for inner pages. */
export default function CtaBand({
  title = "See Skoolms with your own school's classes and fees",
  text = "Book a free demo. We'll show you attendance, fees and parent messages working for a school like yours, and answer your questions about setup and pricing.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="bg-[#23201B] text-white">
      <div className="max-w-5xl mx-auto px-6 py-16 md:py-20 text-center">
        <h2 className="font-sora font-extrabold text-3xl md:text-4xl leading-tight">{title}</h2>
        <p className="mt-4 text-lg text-[#D9D4CC] max-w-2xl mx-auto leading-relaxed">{text}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a
            href="/contact/"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#D4A843] hover:bg-[#E0B856] text-[#23201B] font-bold text-sm shadow-lg transition-colors"
          >
            Book a demo
          </a>
          <WhatsAppButton />
        </div>
      </div>
    </section>
  );
}

export { PrimaryButton };
