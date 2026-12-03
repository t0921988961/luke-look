import type { Locale } from "@/lib/i18n/config";
import { HanRun } from "./HanRun";

/** Split dictionary middle-dot strings for display without changing the source string. */
export function DotParts({
  text,
  locale,
  ruleClassName = "bg-line-strong",
}: {
  text: string;
  locale?: Locale;
  ruleClassName?: string;
}) {
  const parts = text.split(" · ");
  if (parts.length === 1) {
    return locale ? <HanRun text={text} locale={locale} /> : <>{text}</>;
  }
  return (
    <span className="inline-flex flex-wrap items-center gap-x-2.5 gap-y-1">
      {parts.map((part, i) => (
        <span key={i} className="inline-flex items-center gap-2.5">
          {i > 0 ? <span aria-hidden="true" className={`hidden h-3 w-px sm:block ${ruleClassName}`} /> : null}
          {locale ? <HanRun text={part} locale={locale} /> : <span>{part}</span>}
        </span>
      ))}
    </span>
  );
}
