"use client";

import { motion, useReducedMotion } from "framer-motion";

const LIGHTS = [
  { cx: 130, cy: 76, color: "#f3d47c", delay: 0.0 },
  { cx: 112, cy: 96, color: "#fffaf0", delay: 0.45 },
  { cx: 148, cy: 98, color: "#f3d47c", delay: 0.9 },
  { cx: 98, cy: 128, color: "#f3d47c", delay: 0.25 },
  { cx: 132, cy: 135, color: "#fffaf0", delay: 0.75 },
  { cx: 162, cy: 126, color: "#f3d47c", delay: 1.2 },
  { cx: 82, cy: 170, color: "#fffaf0", delay: 0.6 },
  { cx: 114, cy: 178, color: "#f3d47c", delay: 0.15 },
  { cx: 146, cy: 176, color: "#fffaf0", delay: 1.05 },
  { cx: 178, cy: 168, color: "#f3d47c", delay: 0.5 },
  { cx: 64, cy: 212, color: "#f3d47c", delay: 0.85 },
  { cx: 102, cy: 220, color: "#fffaf0", delay: 0.35 },
  { cx: 136, cy: 222, color: "#f3d47c", delay: 1.3 },
  { cx: 168, cy: 218, color: "#fffaf0", delay: 0.7 },
  { cx: 196, cy: 212, color: "#f3d47c", delay: 0.1 },
];

const ORNAMENTS = [
  { cx: 122, cy: 86, r: 4.5, fill: "#b02639", delay: 1.95 },
  { cx: 144, cy: 114, r: 4.8, fill: "#e2b857", delay: 2.02 },
  { cx: 104, cy: 146, r: 5.0, fill: "#e2b857", delay: 2.09 },
  { cx: 156, cy: 154, r: 5.2, fill: "#b02639", delay: 2.16 },
  { cx: 88, cy: 190, r: 5.2, fill: "#b02639", delay: 2.23 },
  { cx: 128, cy: 198, r: 5.5, fill: "#e2b857", delay: 2.3 },
  { cx: 168, cy: 192, r: 5.0, fill: "#b02639", delay: 2.37 },
  { cx: 76, cy: 222, r: 4.8, fill: "#e2b857", delay: 2.42 },
  { cx: 184, cy: 220, r: 4.8, fill: "#e2b857", delay: 2.47 },
];

export function ChristmasTree() {
  const prefersReducedMotion = useReducedMotion();
  const base = prefersReducedMotion ? 0 : 0.65;

  return (
    <div className="relative mx-auto flex w-full max-w-[225px] items-center justify-center sm:max-w-[250px]">
      <svg
        viewBox="0 0 260 285"
        fill="none"
        role="img"
        aria-label="Sapin de Noël illuminé"
        className="h-auto w-full drop-shadow-[0_14px_30px_rgba(0,0,0,0.45)]"
      >
        {/* Sol enneigé */}
        <motion.ellipse
          cx="130"
          cy="264"
          rx="76"
          ry="10"
          fill="#f7f3eb"
          initial={{ opacity: 0, scaleX: prefersReducedMotion ? 1 : 0.45 }}
          animate={{ opacity: 0.15, scaleX: 1 }}
          transition={{ duration: 0.6, delay: base, ease: "easeOut" }}
          style={{ transformOrigin: "130px 264px" }}
        />

        {/* Tronc + relief d'écorce */}
        <motion.path
          d="M116 226 H144 V262 H116 Z"
          fill="#5a3622"
          stroke="#7c4d32"
          strokeWidth="2"
          strokeLinejoin="round"
          initial={{ pathLength: prefersReducedMotion ? 1 : 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.45, delay: base, ease: "easeOut" }}
        />
        <motion.path
          d="M124 232 V256"
          stroke="#3e2416"
          strokeWidth="2"
          strokeLinecap="round"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.7 }}
          transition={{ duration: 0.35, delay: base + 0.35 }}
        />

        {/* Étage 1 (bas, branches festonnées) */}
        <motion.path
          d="M130 156 L222 224 Q198 235 176 227 Q153 237 130 229 Q107 237 84 227 Q62 235 38 224 Z"
          fill="#0f3d2b"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.45, delay: base + 0.5 }}
        />
        <motion.path
          d="M130 156 L222 224 Q198 235 176 227 Q153 237 130 229 Q107 237 84 227 Q62 235 38 224 Z"
          stroke="#257655"
          strokeWidth="2.2"
          strokeLinejoin="round"
          initial={{ pathLength: prefersReducedMotion ? 1 : 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.7, delay: base + 0.2, ease: [0.22, 1, 0.36, 1] }}
        />

        {/* Étage 2 */}
        <motion.path
          d="M130 118 L206 184 Q186 194 168 186 Q149 195 130 188 Q111 195 92 186 Q74 194 54 184 Z"
          fill="#144b35"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.45, delay: base + 0.8 }}
        />
        <motion.path
          d="M130 118 L206 184 Q186 194 168 186 Q149 195 130 188 Q111 195 92 186 Q74 194 54 184 Z"
          stroke="#2d8763"
          strokeWidth="2.2"
          strokeLinejoin="round"
          initial={{ pathLength: prefersReducedMotion ? 1 : 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.65, delay: base + 0.5, ease: [0.22, 1, 0.36, 1] }}
        />

        {/* Étage 3 */}
        <motion.path
          d="M130 82 L188 144 Q168 153 150 146 Q130 154 110 146 Q92 153 72 144 Z"
          fill="#195c41"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.45, delay: base + 1.08 }}
        />
        <motion.path
          d="M130 82 L188 144 Q168 153 150 146 Q130 154 110 146 Q92 153 72 144 Z"
          stroke="#359971"
          strokeWidth="2.2"
          strokeLinejoin="round"
          initial={{ pathLength: prefersReducedMotion ? 1 : 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.6, delay: base + 0.78, ease: [0.22, 1, 0.36, 1] }}
        />

        {/* Étage 4 (cime) */}
        <motion.path
          d="M130 48 L170 104 Q150 112 130 106 Q110 112 90 104 Z"
          fill="#1f6d4e"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.45, delay: base + 1.32 }}
        />
        <motion.path
          d="M130 48 L170 104 Q150 112 130 106 Q110 112 90 104 Z"
          stroke="#40ac81"
          strokeWidth="2.2"
          strokeLinejoin="round"
          initial={{ pathLength: prefersReducedMotion ? 1 : 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.55, delay: base + 1.02, ease: [0.22, 1, 0.36, 1] }}
        />

        {/* Guirlandes dorées courbes */}
        <motion.path
          d="M94 114 Q130 132 166 114"
          stroke="#e2b857"
          strokeWidth="2"
          strokeLinecap="round"
          initial={{ pathLength: prefersReducedMotion ? 1 : 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.9 }}
          transition={{ duration: 0.45, delay: base + 1.35 }}
        />
        <motion.path
          d="M76 154 Q130 176 184 154"
          stroke="#e2b857"
          strokeWidth="2.2"
          strokeLinecap="round"
          initial={{ pathLength: prefersReducedMotion ? 1 : 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.9 }}
          transition={{ duration: 0.5, delay: base + 1.45 }}
        />
        <motion.path
          d="M60 198 Q130 222 200 198"
          stroke="#e2b857"
          strokeWidth="2.4"
          strokeLinecap="round"
          initial={{ pathLength: prefersReducedMotion ? 1 : 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.9 }}
          transition={{ duration: 0.55, delay: base + 1.55 }}
        />

        {/* Halo doux derrière l'étoile */}
        <motion.circle
          cx="130"
          cy="34"
          r="18"
          fill="#f3d47c"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={
            prefersReducedMotion
              ? { opacity: 0.18, scale: 1 }
              : { opacity: [0.12, 0.28, 0.12], scale: [0.9, 1.15, 0.9] }
          }
          transition={
            prefersReducedMotion
              ? { duration: 0.3 }
              : { duration: 2.8, delay: base + 1.8, repeat: Infinity, ease: "easeInOut" }
          }
          style={{ transformOrigin: "130px 34px" }}
        />

        {/* Étoile au sommet */}
        <motion.path
          d="M130 16 L135.4 27.6 L148.2 29.2 L138.8 38.0 L141.2 50.6 L130 44.4 L118.8 50.6 L121.2 38.0 L111.8 29.2 L124.6 27.6 Z"
          fill="#f3d47c"
          stroke="#fff6d6"
          strokeWidth="1.2"
          strokeLinejoin="round"
          initial={{ scale: prefersReducedMotion ? 1 : 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{
            type: "spring",
            stiffness: 260,
            damping: 16,
            delay: base + 1.62,
          }}
          style={{ transformOrigin: "130px 34px" }}
        />

        {/* Boules de Noël avec reflet brillant */}
        {ORNAMENTS.map((item, idx) => (
          <motion.g
            key={idx}
            initial={{ scale: prefersReducedMotion ? 1 : 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{
              type: "spring",
              stiffness: 320,
              damping: 18,
              delay: prefersReducedMotion ? 0 : item.delay,
            }}
            style={{ transformOrigin: `${item.cx}px ${item.cy}px` }}
          >
            {/* Attache dorée */}
            <rect
              x={item.cx - 1.5}
              y={item.cy - item.r - 1.8}
              width="3"
              height="2.2"
              rx="0.6"
              fill="#e2b857"
            />
            <circle
              cx={item.cx}
              cy={item.cy}
              r={item.r}
              fill={item.fill}
              stroke="#f7f3eb"
              strokeOpacity="0.3"
              strokeWidth="0.8"
            />
            {/* Petit reflet sphérique */}
            <circle
              cx={item.cx - item.r * 0.32}
              cy={item.cy - item.r * 0.32}
              r={item.r * 0.28}
              fill="#ffffff"
              fillOpacity="0.55"
            />
          </motion.g>
        ))}

        {/* Lumières chaudes à double halo (clignotement doux et organique) */}
        {LIGHTS.map((light, idx) => (
          <motion.g
            key={idx}
            initial={{ opacity: 0 }}
            animate={
              prefersReducedMotion
                ? { opacity: 0.9 }
                : { opacity: [0.22, 1, 0.22] }
            }
            transition={
              prefersReducedMotion
                ? { duration: 0.3 }
                : {
                    duration: 2.2 + (idx % 4) * 0.38,
                    delay: 2.3 + light.delay,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }
            }
          >
            <circle cx={light.cx} cy={light.cy} r="6.2" fill={light.color} fillOpacity="0.24" />
            <circle cx={light.cx} cy={light.cy} r="2.6" fill={light.color} />
          </motion.g>
        ))}
      </svg>
    </div>
  );
}