import type { Locale } from "./config";
import { enDictionary } from "./dictionaries/en";
import { thDictionary } from "./dictionaries/th";
import type { HomeDictionary } from "./types";

const DICTIONARIES: Record<Locale, HomeDictionary> = {
  th: thDictionary,
  en: enDictionary,
};

export function getDictionary(locale: Locale): HomeDictionary {
  return DICTIONARIES[locale];
}
