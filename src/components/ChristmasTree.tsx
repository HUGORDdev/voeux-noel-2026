"use client";

import { motion, useReducedMotion } from "framer-motion";

const LIGHTS = [
  { cx: 120, cy: 76, color: "#f3d47c", delay: 0 },
  { cx: 98, cy: 102, color: "#f7f3eb", delay: 0.5 },
  { cx: 142, cy: 106, color: "#f3d47c", delay: 1.0 },
  { cx: 86, cy: 138, color: "#f3d47c", delay: 0.3 },
  { cx: 122, cy: 146, color: "#f7f3eb", delay: 0.9 },
  { cx: 156, cy: 140, color: "#f3d47c", delay: 1.4 },
  { cx: 74, cy: 184, color: "#f7f3eb", delay: 0.7 },
  { cx: 106, cy: 192, color: "#f3d47c", delay: 0.2 },
  { cx: 138, cy: 190, color: "#f7f3eb", delay: 1.1 },
  { cx: 168, cy: 186, color: "#f3d47c", delay: 0.6 },
];

const ORNAMENTS = [
  { cx: 112, cy: 90, r: 4.5, fill: "#ab2537", delay: 1.75 },
  { cx: 134, cy: 126, r: 5, fill: "#e2b857", delay: 1.85 },
  { cx: 96, cy: 160, r: 5, fill: "#ab2537", delay: 1.95 },
  { cx: 146, cy: 170, r: 5.2, fill: "#e2b857", delay: 2.05 },
  { cx: 84, cy: 204, r: 5.2, fill: "#e2b857", delay: 2.15 },
  { cx: 124, cy: 208, r: 5.5, fill: "#ab2537", delay: 2.2 },
  { cx: 158, cy: 206, r: 4.8, fill: "#ab2537", delay: 2.25 },
];

export function ChristmasTree() {
  const prefersReducedMotion = useReducedMotion();
  const baseDelay = prefersReducedMotion ? 0 : 0.7;

  return (
    <div className="relative mx-auto flex w-full max-w-[210px] items-center justify-center sm:max-w-[235px]">
      <svg
        viewBox="0 0 240 270"
        fill="none"
        role="img"
        aria-label="Sapin de Noël illuminé"
        className="h-auto w-full drop-shadow-[0_12px_28px_rgba(0,0,0,0.45)]"
      >
        <motion.ellipse
          cx="120"
          cy="248"
          rx="68"
          ry="9"
          fill="#f7f3eb"
          initial={{ opacity: 0, scaleX: prefersReducedMotion ? 1 : 0.5 }}
          animate={{ opacity: 0.14, scaleX: 1 }}
          transition={{ duration: 0.6, delay: baseDelay }}
        />

        <motion.path
          d="M106 216 H134 V246 H106 Z"
          fill="#5c3823"
          stroke="#7a4c30"
          strokeWidth="2"
          strokeLinejoin="round"
          initial={{ pathLength: prefersReducedMotion ? 1 : 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.5, delay: baseDelay, ease: "easeOut" }}
        />

        <motion.path
          d="M44 216 Q120 226 196 216 L154 156 H86 Z"
          fill="#134632"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: baseDelay + 0.45 }}
        />
        <motion.path
          d="M44 216 Q120 226 196 216 L154 156 H86 Z"
          stroke="#277957"
          strokeWidth="2.5"
          strokeLinejoin="round"
          initial={{ pathLength: prefersReducedMotion ? 1 : 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.7, delay: baseDelay + 0.2, ease: "easeInOut" }}
        />

        <motion.path
          d="M62 164 Q120 173 178 164 L144 110 H96 Z"
          fill="#17523b"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: baseDelay + 0.8 }}
        />
        <motion.path
          d="M62 164 Q120 173 178 164 L144 110 H96 Z"
          stroke="#2f8b66"
          strokeWidth="2.5"
          strokeLinejoin="round"
          initial={{ pathLength: prefersReducedMotion ? 1 : 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.65, delay: baseDelay + 0.55, ease: "easeInOut" }}
        />

        <motion.path
          d="M80 116 Q120 123 160 116 L120 52 Z"
          fill="#1c6146"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: baseDelay + 1.1 }}
        />
        <motion.path
          d="M80 116 Q120 123 160 116 L120 52 Z"
          stroke="#399e75"
          strokeWidth="2.5"
          strokeLinejoin="round"
          initial={{ pathLength: prefersReducedMotion ? 1 : 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.6, delay: baseDelay + 0.85, ease: "easeInOut" }}
        />

        <motion.path
          d="M94 98 Q120 112 146 98"
          stroke="#e2b857"
          strokeWidth="2"
          strokeLinecap="round"
          initial={{ pathLength: prefersReducedMotion ? 1 : 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.9 }}
          transition={{ duration: 0.45, delay: baseDelay + 1.15 }}
        />
        <motion.path
          d="M78 144 Q120 162 162 144"
          stroke="#e2b857"
          strokeWidth="2"
          strokeLinecap="round"
          initial={{ pathLength: prefersReducedMotion ? 1 : 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.9 }}
          transition={{ duration: 0.5, delay: baseDelay + 1.25 }}
        />
        <motion.path
          d="M62 194 Q120 214 178 194"
          stroke="#e2b857"
          strokeWidth="2.2"
          strokeLinecap="round"
          initial={{ pathLength: prefersReducedMotion ? 1 : 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.9 }}
          transition={{ duration: 0.55, delay: baseDelay + 1.35 }}
        />

        <motion.path
          d="M120 22 L125.2 33.4 L137.6 34.8 L128.4 43.3 L130.9 55.6 L120 49.4 L109.1 55.6 L111.6 43.3 L102.4 34.8 L114.8 33.4 Z"
          fill="#f3d47c"
          stroke="#e2b857"
          strokeWidth="1.5"
          strokeLinejoin="round"
          initial={{ scale: prefersReducedMotion ? 1 : 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{
            duration: 0.45,
            delay: baseDelay + 1.45,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{ transformOrigin: "120px 39px" }}
        />

        {ORNAMENTS.map((item, idx) => (
          <motion.circle
            key={idx}
            cx={item.cx}
            cy={item.cy}
            r={item.r}
            fill={item.fill}
            stroke="#f7f3eb"
            strokeOpacity="0.35"
            strokeWidth="1"
            initial={{ scale: prefersReducedMotion ? 1 : 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{
              duration: 0.3,
              delay: prefersReducedMotion ? 0 : item.delay,
              ease: "easeOut",
            }}
            style={{ transformOrigin: `${item.cx}px ${item.cy}px` }}
          />
        ))}

        {LIGHTS.map((light, idx) => (
          <motion.circle
            key={idx}
            cx={light.cx}
            cy={light.cy}
            r="3"
            fill={light.color}
            initial={{ opacity: 0 }}
            animate={
              prefersReducedMotion
                ? { opacity: 0.9 }
                : { opacity: [0.28, 1, 0.28] }
            }
            transition={
              prefersReducedMotion
                ? { duration: 0.3 }
                : {
                    duration: 2.3 + (idx % 3) * 0.4,
                    delay: 2.1 + light.delay,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }
            }
          />
        ))}
      </svg>
    </div>
  );
}
