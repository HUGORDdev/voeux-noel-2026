"use client";

import { motion, useReducedMotion } from "framer-motion";

interface LetterRevealProps {
  text: string;
  className?: string;
}

export function LetterReveal({ text, className = "" }: LetterRevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return (
      <motion.h1
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.35 }}
        className={className}
      >
        {text}
      </motion.h1>
    );
  }

  const words = text.split(" ");
  let charIndex = 0;

  return (
    <h1 className={className} aria-label={text}>
      {words.map((word, wordIdx) => (
        <span key={`${word}-${wordIdx}`} className="inline-block whitespace-nowrap">
          {Array.from(word).map((char, idx) => {
            const delay = 0.06 + charIndex * 0.032;
            charIndex += 1;

            return (
              <motion.span
                key={`${wordIdx}-${idx}-${char}`}
                aria-hidden="true"
                className="inline-block"
                initial={{ opacity: 0, y: 16, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                  duration: 0.48,
                  delay,
                  ease: [0.19, 1, 0.22, 1],
                }}
              >
                {char}
              </motion.span>
            );
          })}
          {wordIdx < words.length - 1 && (
            <span aria-hidden="true" className="inline-block">
              &nbsp;
            </span>
          )}
        </span>
      ))}
    </h1>
  );
}