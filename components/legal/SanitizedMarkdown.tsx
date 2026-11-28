import React from 'react';

interface SanitizedMarkdownProps {
  content: string;
  className?: string;
}

/**
 * Validates and sanitizes a URL against malicious protocols (XSS, data exfiltration).
 * Strictly rejects javascript:, data:, vbscript:, and file: protocols.
 */
export function sanitizeUrl(rawUrl: string): { safe: boolean; url: string; isExternal: boolean } {
  if (!rawUrl) return { safe: false, url: '', isExternal: false };
  const trimmed = rawUrl.trim();

  let decoded = trimmed;
  try {
    decoded = decodeURIComponent(trimmed);
  } catch {
    // Malformed URI encoding
    return { safe: false, url: '', isExternal: false };
  }

  // Strip ASCII/Unicode control characters and whitespace to detect obfuscated protocols
  // e.g. "java\0script:", "java\nscript:", "data :"
  const normalized = decoded.replace(/[\u0000-\u001F\u007F-\u009F\s]/g, '').toLowerCase();

  // Strictly block dangerous protocols
  if (
    normalized.startsWith('javascript:') ||
    normalized.startsWith('data:') ||
    normalized.startsWith('vbscript:') ||
    normalized.startsWith('file:')
  ) {
    return { safe: false, url: '', isExternal: false };
  }

  // Allow standard web protocols
  if (trimmed.startsWith('https://') || trimmed.startsWith('http://')) {
    return { safe: true, url: trimmed, isExternal: true };
  }

  // Allow communication intents
  if (trimmed.startsWith('mailto:') || trimmed.startsWith('tel:')) {
    return { safe: true, url: trimmed, isExternal: true };
  }

  // Allow relative internal site links (exclude protocol-relative "//")
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) {
    return { safe: true, url: trimmed, isExternal: false };
  }

  return { safe: false, url: '', isExternal: false };
}

/**
 * Safe, zero-dependency Markdown renderer.
 * Strictly escapes raw HTML strings to prevent XSS / raw injection,
 * enforces noopener noreferrer on external links, and neutralizes malicious protocols.
 */
export default function SanitizedMarkdown({ content, className = '' }: SanitizedMarkdownProps) {
  if (!content) return null;

  const lines = content.split('\n');
  const elements: React.ReactNode[] = [];
  let currentList: string[] = [];
  let isNumberedList = false;

  const flushList = (key: string) => {
    if (currentList.length === 0) return;
    const ListTag = isNumberedList ? 'ol' : 'ul';
    elements.push(
      <ListTag
        key={key}
        className={`my-3 pl-6 space-y-1.5 ${isNumberedList ? 'list-decimal' : 'list-disc'} text-slate-700 text-xs sm:text-sm`}
      >
        {currentList.map((item, idx) => (
          <li key={idx} className="leading-relaxed">
            {renderInline(item)}
          </li>
        ))}
      </ListTag>
    );
    currentList = [];
    isNumberedList = false;
  };

  const renderInline = (text: string): React.ReactNode => {
    // Tokenize images ![alt](url) and links [label](url)
    const parts: React.ReactNode[] = [];
    const tokenRegex = /(!?\[([^\]]*)\]\(([^)]+)\))/g;
    let lastIndex = 0;
    let match: RegExpExecArray | null;

    while ((match = tokenRegex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        parts.push(renderBoldItalic(text.substring(lastIndex, match.index)));
      }

      const isImage = match[1].startsWith('!');
      const label = match[2];
      const rawUrl = match[3];
      const { safe, url, isExternal } = sanitizeUrl(rawUrl);

      if (isImage) {
        if (safe) {
          parts.push(
            <img
              key={`img-${match.index}`}
              src={url}
              alt={label}
              className="max-w-full rounded-xl my-2 border border-slate-200"
            />
          );
        } else {
          // Blocked image
          parts.push(
            <span
              key={`img-blocked-${match.index}`}
              className="text-rose-500 text-xs italic px-2 py-0.5 rounded bg-rose-50 border border-rose-200"
            >
              [Blocked Unsafe Image: {label || 'Image'}]
            </span>
          );
        }
      } else {
        if (safe) {
          parts.push(
            <a
              key={`link-${match.index}`}
              href={url}
              target={isExternal ? '_blank' : undefined}
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline font-medium"
            >
              {renderBoldItalic(label)}
            </a>
          );
        } else {
          // Neutralized link: render label as harmless text
          parts.push(
            <span
              key={`link-blocked-${match.index}`}
              title="Unsafe link protocol blocked (javascript/data/vbscript)"
              className="text-slate-700 font-semibold underline decoration-rose-400 decoration-wavy cursor-not-allowed"
            >
              {renderBoldItalic(label)}
            </span>
          );
        }
      }

      lastIndex = tokenRegex.lastIndex;
    }

    if (lastIndex < text.length) {
      parts.push(renderBoldItalic(text.substring(lastIndex)));
    }

    return parts;
  };

  const renderBoldItalic = (text: string): React.ReactNode => {
    // Match inline code `code` first, then bold **text**, then italic *text*
    const codeParts = text.split(/`([^`]+)`/g);
    return codeParts.map((codeSegment, ci) => {
      if (ci % 2 === 1) {
        return (
          <code key={`code-${ci}`} className="px-1.5 py-0.5 rounded bg-slate-100 font-mono text-xs text-slate-800">
            {codeSegment}
          </code>
        );
      }

      const boldParts = codeSegment.split(/\*\*([^*]+)\*\*/g);
      return boldParts.map((sub, i) => {
        if (i % 2 === 1) {
          return (
            <strong key={`b-${ci}-${i}`} className="font-bold text-slate-900">
              {sub}
            </strong>
          );
        }
        return sub;
      });
    });
  };

  lines.forEach((line, index) => {
    const trimmed = line.trim();

    // Ignore HTML comments like <!-- LEGAL-REVIEW -->
    if (trimmed.startsWith('<!--') && trimmed.endsWith('-->')) {
      return;
    }

    if (!trimmed) {
      flushList(`list-before-${index}`);
      return;
    }

    // Headings
    if (trimmed.startsWith('### ')) {
      flushList(`list-${index}`);
      elements.push(
        <h3 key={`h3-${index}`} className="text-base sm:text-lg font-bold font-heading text-slate-900 mt-6 mb-2">
          {renderInline(trimmed.replace(/^###\s+/, ''))}
        </h3>
      );
    } else if (trimmed.startsWith('## ')) {
      flushList(`list-${index}`);
      elements.push(
        <h2 key={`h2-${index}`} className="text-lg sm:text-xl font-bold font-heading text-slate-900 mt-8 mb-3 pb-1 border-b border-slate-100">
          {renderInline(trimmed.replace(/^##\s+/, ''))}
        </h2>
      );
    } else if (trimmed.startsWith('# ')) {
      flushList(`list-${index}`);
      elements.push(
        <h1 key={`h1-${index}`} className="text-2xl sm:text-3xl font-extrabold font-heading text-slate-900 mb-4">
          {renderInline(trimmed.replace(/^#\s+/, ''))}
        </h1>
      );
    } else if (/^[-*]\s+/.test(trimmed)) {
      if (isNumberedList) flushList(`list-sw-${index}`);
      isNumberedList = false;
      currentList.push(trimmed.replace(/^[-*]\s+/, ''));
    } else if (/^\d+\.\s+/.test(trimmed)) {
      if (!isNumberedList && currentList.length > 0) flushList(`list-sw-${index}`);
      isNumberedList = true;
      currentList.push(trimmed.replace(/^\d+\.\s+/, ''));
    } else if (trimmed.startsWith('> ')) {
      flushList(`list-${index}`);
      elements.push(
        <blockquote key={`quote-${index}`} className="my-3 pl-4 border-l-2 border-blue-500 italic text-slate-600 text-xs sm:text-sm">
          {renderInline(trimmed.replace(/^>\s+/, ''))}
        </blockquote>
      );
    } else {
      flushList(`list-${index}`);
      elements.push(
        <p key={`p-${index}`} className="text-xs sm:text-sm text-slate-700 leading-relaxed my-2.5">
          {renderInline(trimmed)}
        </p>
      );
    }
  });

  flushList('list-end');

  return <div className={`space-y-1 ${className}`}>{elements}</div>;
}
