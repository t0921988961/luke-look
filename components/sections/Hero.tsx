import type { Locale } from "@/lib/i18n/config";
import type { Dict } from "@/lib/i18n/types";
import { DashboardMock, DashboardMockNote } from "@/components/islands/DashboardMock";
import { IslandBoundary } from "@/components/islands/IslandBoundary";
import { TaipeiClock } from "@/components/islands/TaipeiClock";
import { ArrowUpRight } from "@/components/ui/Icons";
import { DotParts } from "@/components/ui/DotParts";
import { SplitWords } from "@/components/ui/SplitWords";

const TITLE_SIZE: Record<Locale, string> = {
  "zh-TW": "text-[clamp(1.85rem,3.8vw,3.6rem)] max-w-[16ch]",
  en: "text-[clamp(1.75rem,3.5vw,3.35rem)] max-w-[18ch]",
  ja: "text-[clamp(1.7rem,3.4vw,3.2rem)] max-w-[20ch]",
  ko: "text-[clamp(1.75rem,3.6vw,3.4rem)] max-w-[16ch]",
};

export function Hero({
  t,
  locale,
  productNote,
}: {
  t: Dict["hero"];
  locale: Locale;
  productNote: string;
}) {
  return (
    <section
      data-hero
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate flex h-[100svh] max-h-[100svh] flex-col overflow-hidden"
    >
      <div
        data-hero-content
        className="relative mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 content-center gap-8 px-5 pt-20 pb-6 md:px-10 md:pt-24 lg:grid-cols-12 lg:items-center lg:gap-10 xl:gap-12 xl:px-16"
      >
        <div className="flex min-w-0 flex-col lg:col-span-5">
          <div className="hero-fade flex items-start justify-between gap-4">
            <p className="label text-muted">
              <DotParts text={t.eyebrow} locale={locale} />
            </p>
            <div className="hidden sm:block">
              <TaipeiClock label={t.localTime} />
            </div>
          </div>

          <p className="hero-fade mt-4 text-[15px] font-medium text-ink-2 md:text-base">{t.greeting}</p>

          <h1 id="hero-title" data-hero-title className={`display mt-1 text-ink ${TITLE_SIZE[locale]}`}>
            {t.title.map((line, li) => (
              <span key={li} className="block">
                {line.map((seg, si) =>
                  typeof seg === "string" ? (
                    <SplitWords key={si} text={seg} locale={locale} />
                  ) : (
                    <span key={si} className="relative inline-block text-primary">
                      <SplitWords text={seg.hl} locale={locale} />
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 200 20"
                        preserveAspectRatio="none"
                        className="pointer-events-none absolute -bottom-[0.08em] left-[-2%] h-[0.22em] w-[104%] overflow-visible"
                      >
                        <path
                          className="hero-underline"
                          d="M3 13C40 6 92 3 132 6s52 6 65 2"
                          fill="none"
                          stroke="var(--primary)"
                          strokeWidth="5"
                          strokeLinecap="round"
                          pathLength={1}
                          vectorEffect="non-scaling-stroke"
                        />
                      </svg>
                    </span>
                  ),
                )}
              </span>
            ))}
          </h1>

          <p className="hero-late pretty mt-3 max-w-[34rem] text-[15px] leading-relaxed text-ink-2 md:text-base">{t.intro}</p>

          <div className="hero-late mt-5 flex flex-wrap gap-3">
            <a
              href="#contact"
              className="shine group inline-flex h-[48px] items-center gap-2 rounded-full bg-primary px-6 text-[15px] font-semibold text-primary-ink transition-transform duration-300 hover:-translate-y-0.5"
            >
              {t.ctaPrimary}
              <ArrowUpRight className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href="#experience"
              className="inline-flex h-[48px] items-center gap-2 rounded-full border border-line-strong bg-transparent px-6 text-[15px] font-semibold text-ink transition-colors duration-300 hover:border-primary hover:text-primary"
            >
              {t.ctaSecondary}
            </a>
          </div>

          <a href="#about" className="hero-late label mt-5 text-muted transition-colors hover:text-ink">
            {t.scroll}
          </a>

          <dl className="hero-late mt-5 hidden gap-4 border-t border-line pt-4 md:grid md:grid-cols-2">
            <div>
              <dt className="label text-muted">{t.nowLabel}</dt>
              <dd className="mt-1 text-sm font-medium text-ink">
                <DotParts text={t.now} locale={locale} />
              </dd>
            </div>
            <div>
              <dt className="label text-muted">{t.stackLabel}</dt>
              <dd className="mt-1 text-sm font-medium text-ink">
                <DotParts text={t.stack} />
              </dd>
            </div>
          </dl>
        </div>

        <div className="hero-late relative min-w-0 lg:col-span-7 lg:col-start-6">
          <div className="mx-auto w-full max-w-[720px] lg:max-w-none">
            <div className="overflow-hidden rounded-[24px] shadow-[var(--shadow)]">
              <IslandBoundary>
                <DashboardMock note={productNote} />
              </IslandBoundary>
            </div>
            <DashboardMockNote note={productNote} />
          </div>
        </div>
      </div>
    </section>
  );
}
