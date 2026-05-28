'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion } from 'motion/react';

interface TerminalCardProps {
  lines: string[];
  typingSpeed?: number;
  onComplete?: () => void;
}

export default function TerminalCard({
  lines,
  typingSpeed = 30,
  onComplete,
}: TerminalCardProps) {
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [currentCharIndex, setCurrentCharIndex] = useState(0);
  const [displayedLines, setDisplayedLines] = useState<string[]>([]);
  const [isComplete, setIsComplete] = useState(false);

  const handleComplete = useCallback(() => {
    setIsComplete(true);
    onComplete?.();
  }, [onComplete]);

  useEffect(() => {
    if (currentLineIndex >= lines.length) {
      handleComplete();
      return;
    }

    const currentLine = lines[currentLineIndex];

    if (currentCharIndex < currentLine.length) {
      const timeout = setTimeout(() => {
        setCurrentCharIndex((prev) => prev + 1);
      }, typingSpeed);
      return () => clearTimeout(timeout);
    }

    // Line finished, move to next after a short pause
    const pause = setTimeout(() => {
      setDisplayedLines((prev) => [...prev, currentLine]);
      setCurrentLineIndex((prev) => prev + 1);
      setCurrentCharIndex(0);
    }, 150);

    return () => clearTimeout(pause);
  }, [currentLineIndex, currentCharIndex, lines, typingSpeed, handleComplete]);

  const renderLine = (text: string, isTyping: boolean, charCount?: number) => {
    const isSuccess = text.startsWith('✓');
    const displayText = isTyping ? text.slice(0, charCount) : text;
    const showPrompt = !isSuccess;

    return (
      <div className="flex">
        {showPrompt && (
          <span className="text-ink-3 select-none mr-2 shrink-0">$ </span>
        )}
        <span className={isSuccess ? 'text-aurora' : 'text-ink-1'}>
          {displayText}
        </span>
        {isTyping && (
          <motion.span
            className="text-signal inline-block ml-[1px]"
            animate={{ opacity: [1, 0] }}
            transition={{ duration: 0.6, repeat: Infinity, repeatType: 'reverse' }}
          >
            ▋
          </motion.span>
        )}
      </div>
    );
  };

  return (
    <div className="bg-depth-3 border border-wire rounded-xl overflow-hidden">
      {/* Header */}
      <div className="flex items-center px-4 py-3 border-b border-wire">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
          <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
          <span className="w-3 h-3 rounded-full bg-[#28c840]" />
        </div>
        <span className="ml-4 text-xs font-mono text-ink-3">terminal</span>
      </div>

      {/* Terminal body */}
      <div className="px-5 py-4 font-mono text-sm leading-relaxed min-h-[120px]">
        {/* Already completed lines */}
        {displayedLines.map((line, i) => (
          <div key={i}>{renderLine(line, false)}</div>
        ))}

        {/* Currently typing line */}
        {!isComplete && currentLineIndex < lines.length && (
          <div>{renderLine(lines[currentLineIndex], true, currentCharIndex)}</div>
        )}

        {/* Blinking cursor after completion */}
        {isComplete && (
          <div className="flex">
            <span className="text-ink-3 select-none mr-2">$ </span>
            <motion.span
              className="text-signal"
              animate={{ opacity: [1, 0] }}
              transition={{ duration: 0.6, repeat: Infinity, repeatType: 'reverse' }}
            >
              ▋
            </motion.span>
          </div>
        )}
      </div>
    </div>
  );
}
