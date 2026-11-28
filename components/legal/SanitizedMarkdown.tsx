import React from 'react';

interface SanitizedMarkdownProps {
  content: string;
  className?: string;
}

/**
 * Safe, zero-dependency Markdown renderer.
 * Strictly escapes raw HTML strings to prevent XSS / raw injection,
 * parsing paragraphs, headings, bullet lists, ordered lists, bold text, and safe links.
 */
export default function SanitizedMarkdown({ content, className = '' }: SanitizedMarkdownProps) {
  if (!content) return null;

  // Split lines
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
    // Replace markdown links [label](url) and bold **text**
    const parts: React.ReactNode[] = [];
    const linkRegex = /\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g;
    let lastIndex = 0;
    let match: RegExpExecArray | null;

    // Process links first
    while ((match = linkRegex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        parts.push(renderBoldItalic(text.substring(lastIndex, match.index)));
      }
      parts.push(
        <a
          key={`link-${match.index}`}
          href={match[2]}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 hover:underline font-medium"
        >
          {match[1]}
        </a>
      );
      lastIndex = linkRegex.lastIndex;
    }
    if (lastIndex < text.length) {
      parts.push(renderBoldItalic(text.substring(lastIndex)));
    }
    return parts;
  };

  const renderBoldItalic = (text: string): React.ReactNode => {
    // Simple bold matcher **bold**
    const boldParts = text.split(/\*\*([^*]+)\*\*/g);
    return boldParts.map((sub, i) => {
      if (i % 2 === 1) {
        return <strong key={i} className="font-bold text-slate-900">{sub}</strong>;
      }
      return sub;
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
      // Bullet item
      if (isNumberedList) flushList(`list-sw-${index}`);
      isNumberedList = false;
      currentList.push(trimmed.replace(/^[-*]\s+/, ''));
    } else if (/^\d+\.\s+/.test(trimmed)) {
      // Numbered item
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
