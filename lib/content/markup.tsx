import React from "react";

/**
 * Parses inline formatting: **bold** and [text](url) safely without dangerouslySetInnerHTML.
 */
function parseInline(text: string): React.ReactNode[] {
  const result: React.ReactNode[] = [];
  // Match **bold** or [text](url)
  const regex = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      result.push(text.slice(lastIndex, match.index));
    }

    const token = match[0];
    if (token.startsWith("**") && token.endsWith("**")) {
      const boldText = token.slice(2, -2);
      result.push(
        <strong key={`bold-${match.index}`} className="font-bold text-on-surface">
          {boldText}
        </strong>
      );
    } else if (token.startsWith("[") && token.includes("](")) {
      const closingBracket = token.indexOf("]");
      const linkText = token.slice(1, closingBracket);
      const url = token.slice(closingBracket + 2, -1).trim();

      // Ensure URL is safe (http, https, or relative)
      const isSafeUrl =
        url.startsWith("http://") ||
        url.startsWith("https://") ||
        url.startsWith("/") ||
        url.startsWith("mailto:") ||
        url.startsWith("tel:");

      if (isSafeUrl) {
        result.push(
          <a
            key={`link-${match.index}`}
            href={url}
            target={url.startsWith("http") ? "_blank" : undefined}
            rel={url.startsWith("http") ? "noopener noreferrer" : undefined}
            className="text-secondary hover:underline font-bold"
          >
            {linkText}
          </a>
        );
      } else {
        result.push(linkText);
      }
    }

    lastIndex = match.index + token.length;
  }

  if (lastIndex < text.length) {
    result.push(text.slice(lastIndex));
  }

  return result;
}

/**
 * Safe markdown parser for longtext content:
 * - Blank lines = paragraphs
 * - Lines starting with '#' = h1, '##' = h2, '###' = h3
 * - Supports **bold** and [text](link)
 * - Pure React elements, 0 dangerouslySetInnerHTML.
 */
export function renderSafeMarkup(content: string): React.ReactNode {
  if (!content) return null;

  // Split into blocks by two or more newlines
  const blocks = content.split(/\n\s*\n/);

  return (
    <div className="flex flex-col gap-space-md text-on-surface-variant leading-relaxed">
      {blocks.map((block, idx) => {
        const trimmed = block.trim();
        if (!trimmed) return null;

        if (trimmed.startsWith("### ")) {
          return (
            <h3 key={idx} className="font-headline-sm text-headline-sm text-primary font-bold mt-space-sm">
              {parseInline(trimmed.slice(4))}
            </h3>
          );
        }

        if (trimmed.startsWith("## ")) {
          return (
            <h2 key={idx} className="font-headline-md text-headline-md text-primary font-bold mt-space-md border-b border-surface-container pb-1">
              {parseInline(trimmed.slice(3))}
            </h2>
          );
        }

        if (trimmed.startsWith("# ")) {
          return (
            <h1 key={idx} className="font-headline-lg text-headline-lg text-primary font-bold mt-space-md">
              {parseInline(trimmed.slice(2))}
            </h1>
          );
        }

        // List item handling if block lines start with - or *
        const lines = trimmed.split("\n");
        if (lines.every((line) => line.trim().startsWith("- ") || line.trim().startsWith("* "))) {
          return (
            <ul key={idx} className="list-disc pl-5 flex flex-col gap-1.5 font-body-md text-body-md">
              {lines.map((line, lIdx) => (
                <li key={lIdx}>
                  {parseInline(line.trim().slice(2))}
                </li>
              ))}
            </ul>
          );
        }

        return (
          <p key={idx} className="font-body-md text-body-md leading-relaxed">
            {lines.map((line, lIdx) => (
              <React.Fragment key={lIdx}>
                {lIdx > 0 && <br />}
                {parseInline(line)}
              </React.Fragment>
            ))}
          </p>
        );
      })}
    </div>
  );
}

export function SafeContent({ text }: { text: string }) {
  return renderSafeMarkup(text);
}

