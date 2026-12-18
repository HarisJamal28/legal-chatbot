// Models sometimes wrap a whole answer in quotation marks (e.g. when told to "respond with" a sentence).
// This removes that wrapper, plus a leading ">" blockquote marker, and squeezes runs of blank lines.
const OPENING = /^["\u201C\u201D\u00AB\u201E]/;
const CLOSING = /["\u201C\u201D\u00BB]+$/;

export function cleanReply(input = "") {
  let t = String(input).replace(/\r\n/g, "\n");

  const lines = t.split("\n").filter((l) => l.trim());
  if (lines.length && lines.every((l) => /^\s*>/.test(l))) t = t.split("\n").map((l) => l.replace(/^\s*>\s?/, "")).join("\n");

  t = t.trim();
  if (OPENING.test(t)) {
    // A short quoted word at the start ("Khula" is ...) is real content, not a wrapper.
    const close = t.slice(1).search(/["\u201D\u00BB]/);
    const isQuotedPhrase = close >= 0 && close < 60 && close < t.length - 2;
    if (!isQuotedPhrase) t = t.replace(OPENING, "").replace(/^\s+/, "").replace(CLOSING, "").trimEnd();
  }
  return t.replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n");
}
