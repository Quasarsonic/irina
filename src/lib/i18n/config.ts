export const locales = ["it", "ru", "de"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "it";

export const localeLabels: Record<Locale, string> = {
  it: "Italiano",
  ru: "Russo",
  de: "Tedesco",
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function withLocale(lang: Locale, href: string) {
  if (href.startsWith("#")) return `/${lang}${href}`;
  if (href.startsWith("/")) return `/${lang}${href}`;
  return `/${lang}/${href}`;
}

const facebookLocales: Record<Locale, string> = {
  it: "it_IT",
  ru: "ru_RU",
  de: "de_DE",
};

export function facebookUrl(lang: Locale) {
  return `https://www.facebook.com/irina.tchermianina?locale=${facebookLocales[lang]}`;
}

export function swapLocale(pathname: string, next: Locale) {
  const parts = pathname.split("/");
  if (isLocale(parts[1] ?? "")) {
    parts[1] = next;
    return parts.join("/") || `/${next}`;
  }
  return withLocale(next, pathname);
}
