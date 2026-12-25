"use client";

import { motion, useReducedMotion } from "framer-motion";

interface GiftBoxProps {
  stage: "idle" | "opening";
  onOpen: () => void;
}

// 22 particules dorées en arc parabolique (précalculées pour 60fps mobile)
const BURST_PARTICLES = [
  { x: -102, peakY: -130, endY: -55, size: 7, delay: 0.28, star: true },
  { x: -74, peakY: -165, endY: -90, size: 5, delay: 0.3, star: false },
  { x: -46, peakY: -188, endY: -115, size: 8, delay: 0.27, star: true },
  { x: -18, peakY: -200, endY: -130, size: 6, delay: 0.29, star: false },
  { x: 14, peakY: -195, endY: -125, size: 8, delay: 0.27, star: true },
  { x: 48, peakY: -182, endY: -105, size: 6, delay: 0.31, star: false },
  { x: 78, peakY: -158, endY: -82, size: 7, delay: 0.28, star: true },
  { x: 108, peakY: -122, endY: -48, size: 5, delay: 0.32, star: false },
  { x: -122, peakY: -84, endY: -22, size: 6, delay: 0.33, star: false },
  { x: 124, peakY: -82, endY: -18, size: 6, delay: 0.33, star: false },
  { x: -62, peakY: -118, endY: -40, size: 4, delay: 0.35, star: false },
  { x: 64, peakY: -115, endY: -36, size: 4, delay: 0.34, star: false },
  { x: -30, peakY: -145, endY: -68, size: 5, delay: 0.32, star: true },
  { x: 32, peakY: -148, endY: -72, size: 5, delay: 0.31, star: true },
  { x: -90, peakY: -98, endY: -30, size: 5, delay: 0.36, star: false },
  { x: 92, peakY: -94, endY: -28, size: 5, delay: 0.35, star: false },
  { x: 0, peakY: -172, endY: -98, size: 6, delay: 0.29, star: false },
  { x: -8, peakY: -122, endY: -50, size: 4, delay: 0.36, star: false },
  { x: -135, peakY: -55, endY: 12, size: 4, delay: 0.37, star: false },
  { x: 136, peakY: -52, endY: 14, size: 4, delay: 0.37, star: false },
  { x: -42, peakY: -95, endY: -20, size: 5, delay: 0.38, star: false },
  { x: 44, peakY: -92, endY: -18, size: 5, delay: 0.38, star: false },
];

export function GiftBox({ stage, onOpen }: GiftBoxProps) {
  const prefersReducedMotion = useReducedMotion();
  const isOpening = stage === "opening";

  return (
    <div className="relative flex flex-col items-center justify-center">
      {/* Halo ambiant qui respire derrière le cadeau */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute h-56 w-56 rounded-full bg-gold/15 blur-2xl"
        animate={
          isOpening
            ? { scale: [1, 1.45, 1.8], opacity: [0.25, 0.6, 0] }
            : prefersReducedMotion
              ? { opacity: 0.22 }
              : { scale: [0.94, 1.08, 0.94], opacity: [0.16, 0.3, 0.16] }
        }
        transition={
          isOpening
            ? { duration: 0.95, ease: "easeOut" }
            : { duration: 3.8, repeat: Infinity, ease: "easeInOut" }
        }
      />

      {/* Faisceau de lumière dorée jaillissant à l'ouverture */}
      {isOpening && !prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-1/2 left-1/2 z-10 h-52 w-36 -translate-x-1/2 rounded-t-full bg-gradient-to-t from-gold/70 via-gold-light/25 to-transparent blur-md"
          style={{ transformOrigin: "bottom center" }}
          initial={{ scaleY: 0.1, scaleX: 0.4, opacity: 0 }}
          animate={{ scaleY: [0.1, 1.15, 1.3], scaleX: [0.4, 1.1, 1.4], opacity: [0, 0.85, 0] }}
          transition={{ duration: 0.72, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
        />
      )}

      {/* Gerbe de particules dorées */}
      {isOpening && !prefersReducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 z-30 -translate-x-1/2 -translate-y-1/2"
        >
          {BURST_PARTICLES.map((p, index) => (
            <motion.span
              key={index}
              className={
                p.star
                  ? "absolute rotate-45 bg-gold-light shadow-[0_0_10px_rgba(243,212,124,0.95)]"
                  : "absolute rounded-full bg-gradient-to-br from-ivory via-gold-light to-gold shadow-[0_0_8px_rgba(226,184,87,0.85)]"
              }
              style={{
                width: p.size,
                height: p.size,
                marginLeft: -p.size / 2,
                marginTop: -p.size / 2,
              }}
              initial={{ x: 0, y: -18, scale: 0.2, opacity: 0 }}
              animate={{
                x: [0, p.x * 0.65, p.x],
                y: [-18, p.peakY, p.endY],
                scale: [0.2, 1.2, 0],
                opacity: [0, 1, 0.9, 0],
                rotate: p.star ? [0, 90, 180] : 0,
              }}
              transition={{
                duration: 0.86,
                delay: p.delay,
                ease: [0.18, 0.89, 0.32, 1],
              }}
            />
          ))}
        </div>
      )}

      {/* Cadeau interactif */}
      <motion.button
        type="button"
        onClick={onOpen}
        disabled={isOpening}
        aria-label="Ouvrir le cadeau"
        className="group relative z-20 cursor-pointer rounded-3xl p-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-4 focus-visible:ring-offset-midnight disabled:cursor-default"
        whileHover={isOpening || prefersReducedMotion ? undefined : { scale: 1.03 }}
        whileTap={isOpening || prefersReducedMotion ? undefined : { scale: 0.95 }}
        animate={
          isOpening
            ? prefersReducedMotion
              ? { opacity: 0 }
              : {
                  scaleX: [1, 1.04, 0.98, 1.03, 1],
                  scaleY: [1, 0.93, 1.02, 0.96, 1],
                  x: [0, -4, 5, -6, 7, -5, 4, 0],
                  rotate: [0, -2, 2.5, -3.5, 3.5, -2, 1.5, 0],
                }
            : prefersReducedMotion
              ? { y: 0, rotate: 0 }
              : {
                  y: [0, -8, 0],
                  rotate: [0, -1.3, 1.3, 0],
                }
        }
        transition={
          isOpening
            ? { duration: 0.34, ease: "easeInOut" }
            : { duration: 4.0, repeat: Infinity, ease: "easeInOut" }
        }
      >
        <div className="relative flex flex-col items-center">
          {/* Couvercle + Nœud en soie */}
          <motion.div
            className="relative z-20 flex flex-col items-center"
            animate={
              isOpening
                ? prefersReducedMotion
                  ? { opacity: 0 }
                  : {
                      y: [0, -18, -175],
                      x: [0, 6, 30],
                      rotate: [0, -8, -28],
                      opacity: [1, 1, 0],
                    }
                : { y: 0, x: 0, rotate: 0, opacity: 1 }
            }
            transition={{
              duration: 0.66,
              delay: isOpening && !prefersReducedMotion ? 0.28 : 0,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {/* Nœud doré détaillé */}
            <svg
              width="94"
              height="42"
              viewBox="0 0 94 42"
              fill="none"
              aria-hidden="true"
              className="-mb-2 drop-shadow-[0_4px_8px_rgba(0,0,0,0.35)]"
            >
              {/* Boucles arrière */}
              <path
                d="M47 34C37 21 18 4 8 11C0 17 11 34 32 34H47Z"
                fill="#c79632"
              />
              <path
                d="M47 34C57 21 76 4 86 11C94 17 83 34 62 34H47Z"
                fill="#c79632"
              />
              {/* Boucles principales */}
              <path
                d="M47 34C39 22 22 9 13 15C6 20 15 34 33 34H47Z"
                fill="#e2b857"
                stroke="#f7dfa0"
                strokeWidth="1.2"
              />
              <path
                d="M47 34C55 22 72 9 81 15C88 20 79 34 61 34H47Z"
                fill="#eab953"
                stroke="#f7dfa0"
                strokeWidth="1.2"
              />
              {/* Plis intérieurs */}
              <path
                d="M43 32C35 25 25 20 19 22"
                stroke="#9a6e1c"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
              <path
                d="M51 32C59 25 69 20 75 22"
                stroke="#9a6e1c"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
              {/* Centre du nœud */}
              <rect
                x="40"
                y="24"
                width="14"
                height="12"
                rx="4"
                fill="#f3d47c"
                stroke="#d4a23a"
                strokeWidth="1.2"
              />
            </svg>

            {/* Couvercle */}
            <div className="relative h-10 w-48 overflow-hidden rounded-lg border border-gold/30 bg-gradient-to-b from-[#b92b3f] via-crimson to-[#7b1523] shadow-[0_10px_22px_rgba(0,0,0,0.45)] sm:h-11 sm:w-52">
              <div className="absolute inset-x-0 top-0 h-px bg-ivory/25" />
              <div className="absolute inset-y-0 left-1/2 w-8 -translate-x-1/2 bg-gradient-to-r from-[#cf9e38] via-gold-light to-[#cf9e38]" />
            </div>
          </motion.div>

          {/* Trait de lumière dorée sous le couvercle avant l'ouverture */}
          {isOpening && !prefersReducedMotion && (
            <motion.div
              aria-hidden="true"
              className="relative z-20 -my-0.5 h-1.5 w-44 rounded-full bg-gold-light shadow-[0_0_16px_rgba(243,212,124,1)] sm:w-48"
              initial={{ opacity: 0, scaleX: 0.3 }}
              animate={{ opacity: [0, 1, 0], scaleX: [0.3, 1.05, 1.1] }}
              transition={{ duration: 0.45, delay: 0.12 }}
            />
          )}

          {/* Corps de la boîte */}
          <motion.div
            className="relative z-10 -mt-1 h-34 w-44 overflow-hidden rounded-b-2xl border border-t-0 border-gold/25 bg-gradient-to-b from-crimson via-[#831927] to-[#5e101a] shadow-[0_26px_50px_rgba(0,0,0,0.62)] sm:h-36 sm:w-48"
            style={{ height: "8.75rem" }}
            animate={
              isOpening
                ? { opacity: [1, 1, 0], scale: [1, 0.98, 0.9], y: [0, 2, 12] }
                : { opacity: 1, scale: 1, y: 0 }
            }
            transition={{
              duration: 0.55,
              delay: isOpening && !prefersReducedMotion ? 0.5 : 0,
              ease: "easeInOut",
            }}
          >
            {/* Ombre portée du couvercle */}
            <div className="absolute inset-x-0 top-0 h-3 bg-gradient-to-b from-black/40 to-transparent" />

            {/* Reflet soyeux diagonal périodique */}
            {!isOpening && !prefersReducedMotion && (
              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 w-16 -skew-x-12 bg-gradient-to-r from-transparent via-ivory/15 to-transparent"
                animate={{ x: [-90, 260] }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  repeatDelay: 3.2,
                  ease: "easeInOut",
                }}
              />
            )}

            {/* Ruban vertical */}
            <div className="absolute inset-y-0 left-1/2 w-8 -translate-x-1/2 bg-gradient-to-r from-[#cf9e38] via-gold-light to-[#cf9e38] shadow-inner" />

            {/* Ruban horizontal */}
            <div className="absolute inset-x-0 top-1/2 h-5 -translate-y-1/2 bg-gradient-to-b from-gold-light/95 via-gold to-[#c89631]" />

            {/* Médaillon central */}
            <div className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-gold-light/80 bg-gradient-to-b from-crimson-light to-[#6a121e] text-gold-light shadow-[0_4px_12px_rgba(0,0,0,0.45)]">
              <i className="bx bx-gift text-lg" aria-hidden="true" />
            </div>
          </motion.div>

          {/* Ombre douce au sol */}
          <motion.div
            aria-hidden="true"
            className="mt-3 h-3 w-36 rounded-full bg-black/45 blur-sm"
            animate={
              isOpening
                ? { scale: 0.7, opacity: 0 }
                : prefersReducedMotion
                  ? { opacity: 0.45 }
                  : { scale: [0.92, 1.04, 0.92], opacity: [0.35, 0.55, 0.35] }
            }
            transition={
              isOpening
                ? { duration: 0.4 }
                : { duration: 4.0, repeat: Infinity, ease: "easeInOut" }
            }
          />
        </div>
      </motion.button>
    </div>
  );
}