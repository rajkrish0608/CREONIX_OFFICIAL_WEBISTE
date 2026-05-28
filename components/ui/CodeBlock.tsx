'use client';

import { type ReactElement } from 'react';

interface CodeBlockProps {
  code: string;
  language?: string;
}

function highlightLine(line: string): ReactElement[] {
  const tokens: ReactElement[] = [];
  // Order matters: comments first, then strings, then keywords, then the rest
  const regex =
    /(\/\/.*$|\/\*[\s\S]*?\*\/)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)|\b(const|let|var|function|import|export|return|from|if|else|default|async|await|class|interface|type|extends|implements|new|throw|try|catch|finally|for|while|do|switch|case|break|continue|of|in|as|typeof|instanceof)\b/gm;

  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(line)) !== null) {
    // Push preceding plain text
    if (match.index > lastIndex) {
      tokens.push(
        <span key={`t-${lastIndex}`} className="text-ink-1">
          {line.slice(lastIndex, match.index)}
        </span>
      );
    }

    if (match[1]) {
      // Comment
      tokens.push(
        <span key={`c-${match.index}`} className="text-ink-3 italic">
          {match[0]}
        </span>
      );
    } else if (match[2]) {
      // String
      tokens.push(
        <span key={`s-${match.index}`} className="text-signal">
          {match[0]}
        </span>
      );
    } else if (match[3]) {
      // Keyword
      tokens.push(
        <span key={`k-${match.index}`} className="text-aurora">
          {match[0]}
        </span>
      );
    }

    lastIndex = match.index + match[0].length;
  }

  // Remaining plain text
  if (lastIndex < line.length) {
    tokens.push(
      <span key={`r-${lastIndex}`} className="text-ink-1">
        {line.slice(lastIndex)}
      </span>
    );
  }

  // Handle empty lines
  if (tokens.length === 0) {
    tokens.push(
      <span key="empty">{'\n'}</span>
    );
  }

  return tokens;
}

export default function CodeBlock({ code, language }: CodeBlockProps) {
  const lines = code.split('\n');

  return (
    <div className="bg-depth-3 border border-wire rounded-xl overflow-hidden">
      {/* Header bar */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-wire">
        {/* Traffic light dots */}
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
          <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
          <span className="w-3 h-3 rounded-full bg-[#28c840]" />
        </div>

        {/* Language badge */}
        {language && (
          <span className="text-[11px] font-mono uppercase tracking-wider text-ink-3 bg-depth-4 px-2.5 py-1 rounded-md">
            {language}
          </span>
        )}
      </div>

      {/* Code body */}
      <pre className="px-5 py-4 overflow-x-auto">
        <code className="font-mono text-sm leading-relaxed">
          {lines.map((line, i) => (
            <div key={i}>
              {highlightLine(line)}
            </div>
          ))}
        </code>
      </pre>
    </div>
  );
}
