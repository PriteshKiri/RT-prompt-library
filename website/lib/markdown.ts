/**
 * Tiny, dependency-free markdown helpers.
 *
 * `inlineMd` handles single-line strings used in prompt notes / intents:
 *   - backtick code spans
 *   - [PLACEHOLDER] tokens → rendered as <code>
 *   - markdown links → anchor tags (target=_blank)
 *
 * `renderBlocks` handles the small block-level subset used in setup steps:
 *   - paragraphs
 *   - numbered and bulleted lists
 *   - fenced code blocks
 *
 * Output is a string of safe HTML. Callers render via
 * `dangerouslySetInnerHTML` — all input is escaped first.
 */

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function inlineMd(str: string): string {
  let s = escapeHtml(str);
  s = s.replace(/`([^`]+)`/g, "<code>$1</code>");
  s = s.replace(
    /\[([A-Z0-9_][A-Z0-9_ /\-—,.]*?)\]/g,
    "<code>[$1]</code>"
  );
  s = s.replace(
    /\[([^\]]+)\]\((https?:[^)]+)\)/g,
    '<a href="$2" target="_blank" rel="noopener">$1</a>'
  );
  return s;
}

export function renderBlocks(md: string): string {
  const lines = md.split("\n");
  let html = "";
  let inCode = false;
  let codeLang = "";
  let codeBuf: string[] = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    if (line.startsWith("```")) {
      if (!inCode) {
        inCode = true;
        codeLang = line.slice(3).trim();
        codeBuf = [];
      } else {
        inCode = false;
        html +=
          '<pre><code data-lang="' +
          escapeHtml(codeLang) +
          '">' +
          escapeHtml(codeBuf.join("\n")) +
          "</code></pre>";
      }
      continue;
    }
    if (inCode) {
      codeBuf.push(line);
      continue;
    }
    if (!line.trim()) continue;

    if (/^\d+\.\s+/.test(line)) {
      const items: string[] = [line];
      while (i + 1 < lines.length && /^\d+\.\s+/.test(lines[i + 1])) {
        items.push(lines[++i]);
      }
      html +=
        "<ol>" +
        items
          .map(
            (l) =>
              "<li>" + inlineMd(l.replace(/^\d+\.\s+/, "")) + "</li>"
          )
          .join("") +
        "</ol>";
      continue;
    }

    if (/^[-*]\s+/.test(line)) {
      const items: string[] = [line];
      while (i + 1 < lines.length && /^[-*]\s+/.test(lines[i + 1])) {
        items.push(lines[++i]);
      }
      html +=
        "<ul>" +
        items
          .map(
            (l) => "<li>" + inlineMd(l.replace(/^[-*]\s+/, "")) + "</li>"
          )
          .join("") +
        "</ul>";
      continue;
    }

    html += "<p>" + inlineMd(line) + "</p>";
  }

  return html;
}
