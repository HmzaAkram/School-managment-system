import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";

/** Header, main landmark and footer for public pages. Server-rendered, no animation libraries. */
export default function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#23201B]">
      <Navbar />
      <main id="main" className="flex-1 pt-20">
        {children}
      </main>
      <Footer />
    </div>
  );
}
