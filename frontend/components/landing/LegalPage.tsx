import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";

/** Shared layout for the Terms and Privacy pages: plain, readable long-form text. */
export default function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#23201B]">
      <Navbar />
      <main className="flex-1 pt-32 pb-24">
        <article
          className="max-w-3xl mx-auto px-6
            [&_h2]:font-sora [&_h2]:font-bold [&_h2]:text-xl [&_h2]:mt-12 [&_h2]:mb-4
            [&_p]:leading-relaxed [&_p]:mb-4 [&_p]:text-[#4A453E]
            [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mb-4 [&_ul]:space-y-2 [&_li]:text-[#4A453E] [&_li]:leading-relaxed
            [&_a]:text-[#A37C27] [&_a]:underline"
        >
          <h1 className="font-sora font-extrabold text-4xl md:text-5xl leading-tight mb-3">{title}</h1>
          <p className="!text-sm !text-[#8C877D] !mb-10">Last updated: {updated}</p>
          {children}
        </article>
      </main>
      <Footer />
    </div>
  );
}
