"use client";

import { motion, useReducedMotion } from "framer-motion";

interface GiftBoxProps {
  stage: "idle" | "opening";
  onOpen: () => void;
}

const PARTICLES = [
  { x: -85, y: -115, size: 7, delay: 0.22 },
  { x: -52, y: -145, size: 5, delay: 0.25 },
  { x: -20, y: -165, size: 8, delay: 0.2 },
  { x: 18, y: -160, size: 6, delay: 0.24 },
  { x: 56, y: -142, size: 8, delay: 0.21 },
  { x: 92, y: -110, size: 5, delay: 0.26 },
  { x: -110, y: -65, size: 6, delay: 0.27 },
  { x: 108, y: -62, size: 7, delay: 0.23 },
  { x: -68, y: -88, size: 4, delay: 0.29 },
  { x: 70, y: -92, size: 5, delay: 0.28 },
  { x: -34, y: -112, size: 6, delay: 0.24 },
  { x: 38, y: -118, size: 5, delay: 0.25 },
  { x: -95, y: -32, size: 5, delay: 0.3 },
  { x: 96, y: -30, size: 6, delay: 0.29 },
  { x: 0, y: -135, size: 7, delay: 0.22 },
  { x: -12, y: -85, size: 4, delay: 0.27 },
];

export function GiftBox({ stage, onOpen }: GiftBoxProps) {
  const prefersReducedMotion = useReducedMotion();
  const isOpening = stage === "opening";

  return (
    <div className="relative flex flex-col items-center justify-center">
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute h-48 w-48 rounded-full bg-gold/15 blur-2xl"
        animate={
          isOpening
            ? { scale: 1.5, opacity: 0.45 }
            : prefersReducedMotion
              ? { opacity: 0.2 }
              : { scale: [0.95, 1.08, 0.95], opacity: [0.16, 0.28, 0.16] }
        }
        transition={
          isOpening
            ? { duration: 0.6, ease: "easeOut" }
            : { duration: 3.4, repeat: Infinity, ease: "easeInOut" }
        }
      />

      {isOpening && !prefersReducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2"
        >
          {PARTICLES.map((p, index) => (
            <motion.span
              key={index}
              className="absolute rounded-full bg-gradient-to-br from-gold-light to-gold shadow-[0_0_8px_rgba(243,212,124,0.85)]"
              style={{
                width: p.size,
                height: p.size,
                marginLeft: -p.size / 2,
                marginTop: -p.size / 2,
              }}
              initial={{ x: 0, y: -12, scale: 0.2, opacity: 0 }}
              animate={{
                x: p.x,
                y: p.y,
                scale: [0.3, 1.15, 0],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 0.78,
                delay: p.delay,
                ease: [0.16, 1, 0.3, 1],
              }}
            />
          ))}
        </div>
      )}

      <motion.button
        type="button"
        onClick={onOpen}
        disabled={isOpening}
        aria-label="Ouvrir le cadeau"
        className="group relative z-10 cursor-pointer rounded-3xl p-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-4 focus-visible:ring-offset-midnight disabled:cursor-default"
        whileTap={isOpening || prefersReducedMotion ? undefined : { scale: 0.96 }}
        animate={
          isOpening
            ? prefersReducedMotion
              ? { opacity: 0 }
              : {
                  x: [0, -7, 7, -6, 6, -3, 3, 0],
                  rotate: [0, -3, 3, -2.5, 2.5, -1, 1, 0],
                }
            : prefersReducedMotion
              ? { y: 0, rotate: 0 }
              : {
                  y: [0, -7, 0],
                  rotate: [0, -1.5, 1.5, 0],
                }
        }
        transition={
          isOpening
            ? { duration: 0.42, ease: "easeInOut" }
            : { duration: 3.6, repeat: Infinity, ease: "easeInOut" }
        }
      >
        <div className="relative flex flex-col items-center">
          <motion.div
            className="relative z-20 flex flex-col items-center"
            animate={
              isOpening
                ? prefersReducedMotion
                  ? { opacity: 0 }
                  : { y: -135, x: 18, rotate: -22, opacity: 0 }
                : { y: 0, x: 0, rotate: 0, opacity: 1 }
            }
            transition={{
              duration: 0.55,
              delay: isOpening && !prefersReducedMotion ? 0.24 : 0,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <svg
              width="78"
              height="34"
              viewBox="0 0 78 34"
              fill="none"
              aria-hidden="true"
              className="-mb-1.5 drop-shadow-sm"
            >
              <path
                d="M39 28C32 18 17 5 9 11C2 16 10 29 27 29H39Z"
                fill="#e2b857"
                stroke="#f3d47c"
                strokeWidth="1.5"
              />
              <path
                d="M39 28C46 18 61 5 69 11C76 16 68 29 51 29H39Z"
                fill="#d4a743"
                stroke="#f3d47c"
                strokeWidth="1.5"
              />
              <circle cx="39" cy="27" r="6" fill="#f3d47c" />
            </svg>

            <div className="relative h-9 w-44 rounded-lg border border-gold/25 bg-gradient-to-b from-crimson-light to-crimson shadow-lg sm:h-10 sm:w-48">
              <div className="absolute inset-y-0 left-1/2 w-7 -translate-x-1/2 bg-gradient-to-r from-gold via-gold-light to-gold" />
            </div>
          </motion.div>

          <motion.div
            className="relative z-10 -mt-1 h-32 w-40 overflow-hidden rounded-b-xl border border-t-0 border-gold/20 bg-gradient-to-b from-crimson to-[#6e1420] shadow-[0_22px_45px_rgba(0,0,0,0.55)] sm:h-36 sm:w-44"
            animate={
              isOpening
                ? { opacity: 0, scale: 0.94 }
                : { opacity: 1, scale: 1 }
            }
            transition={{
              duration: 0.4,
              delay: isOpening && !prefersReducedMotion ? 0.45 : 0,
              ease: "easeOut",
            }}
          >
            <div className="absolute inset-x-0 top-0 h-2.5 bg-black/25" />
            <div className="absolute inset-y-0 left-1/2 w-7 -translate-x-1/2 bg-gradient-to-r from-gold via-gold-light to-gold" />
            <div className="absolute inset-x-0 top-1/2 h-5 -translate-y-1/2 bg-gradient-to-b from-gold-light/90 to-gold/90 opacity-95" />
            <div className="absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-gold-light/70 bg-crimson text-gold-light shadow">
              <i className="bx bx-gift text-lg" aria-hidden="true" />
            </div>
          </motion.div>
        </div>
      </motion.button>
    </div>
  );
}
