"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from "framer-motion";
import { SnowCanvas } from "./SnowCanvas";
import { GiftBox } from "./GiftBox";
import { LetterReveal } from "./LetterReveal";
import { ChristmasTree } from "./ChristmasTree";
import { ShareCardForm } from "./ShareCardForm";

interface ChristmasCardExperienceProps {
  initialFriendName: string | null;
}

type Stage = "welcome" | "opening" | "revealed";

export function ChristmasCardExperience({
  initialFriendName,
}: ChristmasCardExperienceProps) {
  const [stage, setStage] = useState<Stage>("welcome");
  const prefersReducedMotion = useReducedMotion();

  const greetingTitle = initialFriendName
    ? `Joyeux Noël, ${initialFriendName}`
    : "Joyeux Noël";

  useEffect(() => {
    if (stage !== "opening") return;

    const delayMs = prefersReducedMotion ? 220 : 920;
    const timer = window.setTimeout(() => {
      setStage("revealed");
    }, delayMs);

    return () => window.clearTimeout(timer);
  }, [stage, prefersReducedMotion]);

  const handleOpenGift = () => {
    if (stage === "welcome") {
      setStage("opening");
    }
  };

  const handleReplay = () => {
    setStage("welcome");
  };

  return (
    <MotionConfig reducedMotion="user">
      <main className="night-sky-bg relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden px-5 pt-8 pb-20 sm:pb-24">
        <SnowCanvas />

        <div className="relative z-10 flex w-full max-w-md flex-col items-center text-center">
          <AnimatePresence mode="wait">
            {stage !== "revealed" ? (
              <motion.section
                key="gift-stage"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="flex flex-col items-center"
              >
                <GiftBox
                  stage={stage === "opening" ? "opening" : "idle"}
                  onOpen={handleOpenGift}
                />

                <motion.p
                  animate={{ opacity: stage === "opening" ? 0 : 1 }}
                  transition={{ duration: 0.25 }}
                  className="mt-7 max-w-xs text-base font-medium leading-relaxed text-ivory/90 sm:text-lg"
                >
                  Tu as un cadeau. Touche-le pour l&apos;ouvrir.
                </motion.p>
              </motion.section>
            ) : (
              <motion.section
                key="reveal-stage"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4 }}
                className="flex w-full flex-col items-center"
              >
                <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-gold/25 bg-midnight-light/70 px-3.5 py-1 text-[11px] font-medium uppercase tracking-[0.18em] text-gold-light">
                  <i className="bx bxs-star text-xs text-gold" aria-hidden="true" />
                  <span>Vœux de Noël</span>
                </div>

                <LetterReveal
                  text={greetingTitle}
                  className="font-display text-4xl font-bold leading-tight tracking-tight text-gold-light sm:text-5xl"
                />

                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.55,
                    delay: prefersReducedMotion ? 0.1 : 0.75,
                    ease: "easeOut",
                  }}
                  className="mt-4 max-w-sm text-sm leading-relaxed text-ivory/90 sm:text-base"
                >
                  Que cette fête t&apos;apporte joie, paix et de beaux moments avec ceux que tu aimes.
                </motion.p>

                <div className="mt-5 w-full">
                  <ChristmasTree />
                </div>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{
                    duration: 0.45,
                    delay: prefersReducedMotion ? 0.2 : 1.8,
                  }}
                  className="flex w-full justify-center"
                >
                  <ShareCardForm onReplay={handleReplay} />
                </motion.div>
              </motion.section>
            )}
          </AnimatePresence>
        </div>
      </main>
    </MotionConfig>
  );
}
