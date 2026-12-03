import type { Locale } from "@/lib/i18n/config";
import { SplitWords } from "./SplitWords";

export function SectionHead({
  index,
  title,
  intro,
  id,
  locale,
}: {
  index: string;
  title: string;
  intro?: string;
  id: string;
  locale: Locale;
}) {
  return (
    <header className="grid gap-4 md:grid-cols-12 md:items-end md:gap-6">
      <h2 id={id} data-split className="display text-[clamp(2.4rem,6vw,5.5rem)] text-ink md:col-span-7">
        <span className="label mb-3 block text-primary">{index}</span>
        <SplitWords text={title} locale={locale} />
      </h2>
      {intro && (
        <p
          data-reveal
          className="pretty max-w-md text-base leading-relaxed text-muted md:col-span-4 md:col-start-9 md:pb-2 md:text-[17px]"
        >
          {intro}
        </p>
      )}
    </header>
  );
}
