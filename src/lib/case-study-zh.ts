import copy from "../i18n/case-studies.zh.json";
import { run } from "../i18n";
import type { Block, RichTextSpan } from "./types";

// Keyed by the English text in Notion, so an edited English block shows in English until it is translated again.
const translations: Record<string, string> = copy;

function spans(text: string): RichTextSpan[] {
  return text
    .split(/(\[[^\]]+\]\([^)]+\))/)
    .filter(Boolean)
    .map((part) => {
      const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      return link
        ? { text: run("zh", link[1]), bold: false, link: link[2] }
        : { text: run("zh", part), bold: false };
    });
}

export function toChinese(blocks: Block[]): Block[] {
  return blocks.map((block) => {
    const text = translations[block.text];
    if (!text) {
      if (block.text) console.warn(`No Chinese case-study text for: ${block.text.slice(0, 80)}`);
      return { ...block, lang: "en" };
    }
    return { ...block, text: run("zh", text), richText: spans(text), lang: "zh" };
  });
}
