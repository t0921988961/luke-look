import type { Locale } from "@/lib/i18n/config";
import type { Dict } from "@/lib/i18n/types";
import { LINKS } from "@/lib/site";
import { CookieSettingsButton } from "@/components/islands/CookieSettingsButton";
import { MotionToggle } from "@/components/islands/MotionToggle";
import { NoTrackDot } from "@/components/islands/NoTrackDot";
import { PrivacyDetails } from "@/components/sections/PrivacyDetails";
import { ArrowUpRight, MailIcon } from "@/components/ui/Icons";
import { DotParts } from "@/components/ui/DotParts";
import { SplitWords } from "@/components/ui/SplitWords";

const PRIMARY_LINKS = [
  { label: "LinkedIn", href: LINKS.linkedin, method: "linkedin" },
  { label: "CakeResume", href: LINKS.cake, method: "cakeresume" },
] as const;

/** Statement footer: always kiln-ember ink on deep, independent of page theme. */
export function ContactFooter({
  t,
  locale,
  motion,
  privacy,
  settings,
  notrack,
  translationNote,
}: {
  t: Dict["contact"];
  locale: Locale;
  motion: { pause: string; play: string };
  privacy: { title: string; paragraphs: string[] };
  settings: string;
  notrack: string;
  translationNote: string;
}) {
  return (
    <footer
      id="site-footer"
      className="bg-deep"
      style={{ color: "var(--on-deep)", ["--ink" as string]: "var(--on-deep)", ["--ink-2" as string]: "var(--on-deep-2)", ["--muted" as string]: "var(--on-deep-muted)" }}
    >
      <div className="relative isolate overflow-hidden bg-deep">
        <div className="mx-auto max-w-[1440px] px-5 pt-20 pb-8 md:px-10 md:pt-32 xl:px-16">
          <div className="mx-auto max-w-[1312px]">
            <section id="contact" aria-labelledby="contact-title" className="scroll-mt-20">
              <div className="flex items-center gap-4">
                <span className="label text-primary">06</span>
                <span data-line className="h-px flex-1 origin-left bg-[color-mix(in_oklab,var(--on-deep)_20%,transparent)]" />
                <span className="label" style={{ color: "var(--on-deep-muted)" }}>
                  <DotParts text={t.eyebrow} locale={locale} ruleClassName="bg-[color-mix(in_oklab,var(--on-deep)_30%,transparent)]" />
                </span>
              </div>

              <h2 id="contact-title" data-split className="display mt-10 text-[clamp(3rem,10vw,9.5rem)] md:mt-14" style={{ color: "var(--on-deep)" }}>
                <SplitWords text={t.title} locale={locale} />
              </h2>
              <p data-reveal className="pretty mt-6 max-w-xl text-base md:text-lg" style={{ color: "var(--on-deep-2)" }}>
                {t.body}
              </p>

              <ul data-reveal className="mt-12 flex flex-wrap gap-3 md:mt-16">
                {PRIMARY_LINKS.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-track="contact_click"
                      data-param-method={l.method}
                      data-param-location="contact"
                      className="group inline-flex h-12 items-center gap-2 rounded-full bg-primary px-6 text-[15px] font-semibold text-primary-ink transition-transform duration-300 hover:-translate-y-0.5"
                    >
                      {l.label}
                      <ArrowUpRight className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </li>
                ))}
              </ul>

              <div data-reveal className="mt-8 flex flex-col gap-4">
                <button
                  type="button"
                  data-email-toggle=""
                  aria-expanded="false"
                  aria-controls="email-reveal"
                  data-reveal-label={t.reveal}
                  data-hide-label={t.hide}
                  data-copy-label={t.copy}
                  data-copied-label={t.copied}
                  data-send-label={t.send}
                  className="inline-flex h-12 w-fit items-center gap-2 rounded-full border px-6 text-[15px] font-semibold transition-colors"
                  style={{ color: "var(--on-deep)", borderColor: "color-mix(in oklab, var(--on-deep) 35%, transparent)" }}
                >
                  <MailIcon className="text-[17px] text-primary" />
                  <span data-email-label="">{t.reveal}</span>
                </button>
                <noscript>
                  <p className="text-sm" style={{ color: "var(--on-deep-muted)" }}>
                    {t.noscript}
                  </p>
                </noscript>
                <div id="email-reveal" aria-live="polite" />
              </div>
            </section>

            {translationNote && (
              <p className="mt-16 max-w-xl text-sm" style={{ color: "var(--on-deep-muted)" }}>
                {translationNote}
              </p>
            )}
            <div className="mt-10">
              <PrivacyDetails title={privacy.title} paragraphs={privacy.paragraphs} settings={settings} />
            </div>
            <div
              className="mt-10 flex flex-col gap-4 border-t pt-6 text-sm md:flex-row md:items-center md:justify-between"
              style={{ borderColor: "color-mix(in oklab, var(--on-deep) 20%, transparent)", color: "var(--on-deep-muted)" }}
            >
              <div className="flex flex-col gap-2">
                <p style={{ color: "var(--on-deep-2)" }}>{t.rights}</p>
                <NoTrackDot label={notrack} />
                <CookieSettingsButton label={settings} />
              </div>
              <MotionToggle pause={motion.pause} play={motion.play} variant="text" />
              <a
                href="#top"
                className="inline-flex items-center gap-2 self-start transition-opacity hover:opacity-100 md:self-auto"
                style={{ color: "var(--on-deep-2)" }}
              >
                {t.backToTop}
                <ArrowUpRight className="-rotate-45" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
