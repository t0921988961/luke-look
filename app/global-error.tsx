"use client";

import "./globals.css";
import Link from "next/link";

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="zh-Hant-TW" data-theme="dark">
      <body>
        <main className="flex min-h-[100svh] flex-col items-start justify-center gap-6 bg-bg px-5 md:px-16">
          <h1 className="display text-[clamp(2.2rem,6vw,4.5rem)] text-ink">發生了一點問題。</h1>
          <p lang="en" className="text-xl font-semibold text-ink-2">
            Something went wrong.
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => reset()}
              className="inline-flex h-12 items-center rounded-full bg-primary px-6 text-[15px] font-semibold text-primary-ink"
            >
              <span>重新整理</span>
              <span aria-hidden="true" className="mx-2.5 hidden h-3 w-px bg-primary-ink/40 sm:block" />
              <span lang="en">Try again</span>
            </button>
            <Link
              href="/"
              className="inline-flex h-12 items-center rounded-full border border-line-strong px-6 text-[15px] font-semibold text-ink"
            >
              <span>回到首頁</span>
              <span aria-hidden="true" className="mx-2.5 hidden h-3 w-px bg-line-strong sm:block" />
              <span lang="en">Home</span>
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
