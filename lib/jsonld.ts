import { htmlLang, localePath, type Locale } from "./i18n/config";
import { getDictionary } from "./i18n/get-dictionary";
import { CONTENT_UPDATED, LINKS, PERSON, SITE_URL } from "./site";

const JOB_TITLE: Record<Locale, string> = {
  "zh-TW": "前端工程師",
  en: "Front-end Engineer",
  ja: "フロントエンドエンジニア",
  ko: "프론트엔드 엔지니어",
};

/** Current employer, as written on the page. No school: education is not published. */
const EMPLOYER: Record<Locale, string> = {
  "zh-TW": "神達電腦",
  en: "MiTAC",
  ja: "神達電腦（MiTAC）",
  ko: "MiTAC",
};

/** Tools named on the résumé and on the page. WebRTC stays off this list. */
const KNOWS_ABOUT = ["Vue 3", "Angular", "TypeScript", "RxJS", "Pinia", "vue-i18n", "Vitest", "ECharts"];

const HOME_URL = `${SITE_URL}/`;

/** One node id per entity across every locale, so search engines merge them into one person and one site. */
export const PERSON_ID = `${HOME_URL}#person`;
export const WEBSITE_ID = `${HOME_URL}#website`;

function pageUrl(locale: Locale) {
  return `${SITE_URL}${localePath(locale)}`;
}

/** Factual Person data. No email, no GitHub, no school. Language claim stays at zh-TW (plan §3.3). */
export function buildPersonJsonLd(locale: Locale) {
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: PERSON.name,
    alternateName: [PERSON.nativeName, PERSON.romanizedName],
    jobTitle: JOB_TITLE[locale],
    url: HOME_URL,
    worksFor: { "@type": "Organization", name: EMPLOYER[locale] },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Taipei",
      addressCountry: "TW",
    },
    sameAs: [LINKS.linkedin, LINKS.cake],
    knowsAbout: KNOWS_ABOUT,
    knowsLanguage: "zh-TW",
  };
}

/** Person, WebSite and ProfilePage for the locale. One graph, no education. */
export function buildStructuredData(locale: Locale) {
  const t = getDictionary(locale);
  const person = buildPersonJsonLd(locale);
  const url = pageUrl(locale);
  return {
    "@context": "https://schema.org",
    "@graph": [
      person,
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        name: `${PERSON.name} ${PERSON.nativeName}`,
        alternateName: [PERSON.name, PERSON.nativeName],
        url: HOME_URL,
        inLanguage: ["zh-Hant-TW", "en"],
        publisher: { "@id": PERSON_ID },
      },
      {
        "@type": "ProfilePage",
        "@id": `${url}#profile`,
        url,
        name: t.meta.title,
        description: t.meta.description,
        inLanguage: htmlLang(locale),
        dateModified: CONTENT_UPDATED,
        // The OG card is a text card, not a photo, so it describes the page and not the Person.
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: `${SITE_URL}/og/${locale}.png`,
          width: 1200,
          height: 630,
        },
        isPartOf: { "@id": WEBSITE_ID },
        mainEntity: { "@id": PERSON_ID },
        about: { "@id": PERSON_ID },
      },
    ],
  };
}
