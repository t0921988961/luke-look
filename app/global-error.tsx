"use client";

import "./globals.css";
import Link from "next/link";

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="zh-Hant-TW">
      <body>
        <main className="flex min-h-[100svh] flex-col items-start justify-center gap-6 px-5 md:px-16">
          <p className="label text-primary">(error)</p>
          <h1 className="display text-[clamp(2.2rem,6vw,4.5rem)] text-ink">發生了一點問題。</h1>
          <p lang="en" className="text-xl font-semibold text-ink-2">
            Something went wrong.
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => reset()}
              className="inline-flex h-12 flex-col items-start justify-center rounded-none bg-primary px-6 py-2 text-[15px] font-semibold leading-tight text-primary-ink"
            >
              <span>重新整理</span>
              <span lang="en" className="text-xs font-medium opacity-80">
                Try again
              </span>
            </button>
            <Link
              href="/"
              className="inline-flex h-12 flex-col items-start justify-center rounded-none border border-line-strong px-6 py-2 text-[15px] font-semibold leading-tight text-ink"
            >
              <span>回到首頁</span>
              <span lang="en" className="text-xs font-medium text-muted">
                Home
              </span>
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
