import type { Locale } from "@/lib/i18n/config";
import { de } from "@/lib/i18n/de";
import { it, type Dictionary } from "@/lib/i18n/it";
import { ru } from "@/lib/i18n/ru";

const dictionaries: Record<Locale, Dictionary> = { it, ru, de };

export function getDictionary(lang: Locale) {
  return dictionaries[lang];
}

export type { Dictionary };
