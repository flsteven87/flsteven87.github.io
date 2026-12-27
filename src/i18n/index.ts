import { en } from "./en";
import { zh } from "./zh";
import { zhPhrases } from "../lib/zh-phrases.js";

export type Locale = "en" | "zh";
type Copy = typeof en;

// Head metadata and link targets stay as written; everything else is a text run.
const SKIP = new Set(["meta", "email", "linkedin", "github", "url", "resume_url", "report_url", "value", "slug", "alt"]);

/** Keep the last two words of a sentence-length run together, so no line ends on one word. */
function tieLastWord(text: string): string {
  if (text.split(" ").length < 6) return text;
  return text.replace(/ (\S+)$/, " $1");
}

/**
 * Chinese copy renders with word-break: keep-all, so every run carries phrase
 * boundaries, and a number stays on the line of the unit that follows it.
 */
function zhRun(text: string): string {
  return zhPhrases(text).replace(/(\d%?)[​  ]+(?=\p{Script=Han})/gu, "$1 ");
}

function mapRuns<T>(value: T, run: (text: string) => string, key = ""): T {
  if (SKIP.has(key)) return value;
  if (typeof value === "string") return run(value) as T;
  if (Array.isArray(value)) return value.map((v) => mapRuns(v, run)) as T;
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([k, v]) => [k, mapRuns(v, run, k)]),
    ) as T;
  }
  return value;
}

const translations: Record<Locale, Copy> = {
  en: mapRuns(en, tieLastWord),
  zh: mapRuns(zh, zhRun) as unknown as Copy,
};

export function t(lang: Locale): Copy {
  return translations[lang];
}

/** Prepare a text run that comes from outside the i18n files, such as a Notion tagline. */
export function run(lang: Locale, text: string): string {
  return lang === "zh" ? zhRun(text) : tieLastWord(text);
}
