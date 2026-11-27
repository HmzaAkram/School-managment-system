"use client";

import { useEffect } from "react";

/**
 * Friendly error screen for any route that throws while rendering in the
 * browser. Kept self-contained (no header/footer imports) so it still works
 * if a shared component is what failed.
 */
export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main id="main" className="min-h-screen flex items-center justify-center bg-[#FAF8F5] px-6">
      <div className="max-w-lg text-center">
        <p className="font-mono text-sm font-bold text-[#7A5A17]">Something went wrong</p>
        <h1 className="mt-3 font-sora font-extrabold text-3xl md:text-4xl text-[#23201B]">Sorry, this page didn&apos;t load properly</h1>
        <p className="mt-4 text-[#4A453E] text-lg">
          This is usually a brief problem, such as a weak internet connection. Please try again.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={reset}
            className="px-7 py-3.5 rounded-full bg-[#23201B] hover:bg-[#3D382F] text-white font-bold text-sm"
          >
            Try again
          </button>
          {/* A plain <a>: a full reload recovers even if client-side navigation is what broke. */}
          <a href="/" className="px-6 py-3.5 rounded-full border border-[#D9D4CC] bg-white text-[#23201B] font-bold text-sm">
            Go to the home page
          </a>
        </div>
      </div>
    </main>
  );
}
