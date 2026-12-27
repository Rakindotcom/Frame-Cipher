/**
 * Computes accurate word count and reading time (at ~220 WPM) from a blog post's
 * HTML/markdown content, structured blocks, sections, FAQs, or stored wordCount.
 */

const WORDS_PER_MINUTE = 220;

export function stripHtmlAndMarkdown(raw: string): string {
  return String(raw || "")
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/^#{1,6}\s+/gm, " ")
    .replace(/[*_~`>]+/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&[a-z#0-9]+;/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function countWordsFromText(text: string): number {
  const clean = stripHtmlAndMarkdown(text);
  if (!clean) return 0;
  return clean.split(" ").filter(Boolean).length;
}

export function extractPostWordCount(post: {
  wordCount?: number | string | null;
  content?: string | null;
  blocks?: any[] | null;
  sections?: Array<{
    heading?: string;
    paragraphs?: string[];
    callout?: { title?: string; message?: string };
    formula?: { description?: string };
  }> | null;
  faqs?: Array<{ question?: string; answer?: string }> | null;
}): number {
  let counted = 0;

  if (typeof post.content === "string" && post.content.trim().length > 0) {
    counted += countWordsFromText(post.content);
  }

  if (counted === 0 && Array.isArray(post.blocks) && post.blocks.length > 0) {
    for (const block of post.blocks) {
      const text =
        typeof block === "string"
          ? block
          : typeof block?.content === "string"
          ? block.content
          : "";
      if (text) counted += countWordsFromText(text);
    }
  }

  if (counted === 0 && Array.isArray(post.sections) && post.sections.length > 0) {
    for (const sec of post.sections) {
      if (sec.heading) counted += countWordsFromText(sec.heading);
      if (Array.isArray(sec.paragraphs)) {
        for (const p of sec.paragraphs) {
          counted += countWordsFromText(p);
        }
      }
      if (sec.callout?.title) counted += countWordsFromText(sec.callout.title);
      if (sec.callout?.message) counted += countWordsFromText(sec.callout.message);
      if (sec.formula?.description) counted += countWordsFromText(sec.formula.description);
    }
  }

  if (Array.isArray(post.faqs) && post.faqs.length > 0) {
    for (const faq of post.faqs) {
      if (faq.question) counted += countWordsFromText(faq.question);
      if (faq.answer) counted += countWordsFromText(faq.answer);
    }
  }

  if (counted > 0) return counted;

  const stored = Number(post.wordCount);
  if (Number.isFinite(stored) && stored > 0) {
    return Math.round(stored);
  }

  return 0;
}

export function formatReadTime(wordCount: number): string {
  const minutes = Math.max(1, Math.ceil(wordCount / WORDS_PER_MINUTE));
  return `${minutes} min read`;
}

export function resolvePostReadTime(post: {
  wordCount?: number | string | null;
  readTime?: string | null;
  content?: string | null;
  blocks?: any[] | null;
  sections?: any[] | null;
  faqs?: any[] | null;
}): { wordCount: number; readTime: string } {
  const wordCount = extractPostWordCount(post);
  if (wordCount > 0) {
    return {
      wordCount,
      readTime: formatReadTime(wordCount),
    };
  }

  const existing = typeof post.readTime === "string" ? post.readTime.trim() : "";
  if (existing) {
    return {
      wordCount: 0,
      readTime: existing,
    };
  }

  return {
    wordCount: 0,
    readTime: "4 min read",
  };
}
