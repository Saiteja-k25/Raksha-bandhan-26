"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import type { Story } from "../_data/story";
import { EASE } from "./Reveal";
import { WaxSeal } from "./WaxSeal";

type Phase = "sealed" | "opening" | "gone";

/**
 * The way in: a sealed envelope the reader taps to open.
 *
 * Nothing opens on its own. The whole card is one button, so a tap, Enter or
 * Space all work. The seal lets go first, then the card lifts, then the
 * backdrop clears — driven by an explicit phase and plain `animate` props,
 * so the gate always comes down even if an animation is cut short.
 */
export function Opening({ envelope }: { envelope: Story["envelope"] }) {
  const reduced = useReducedMotion();
  const [phase, setPhase] = useState<Phase>("sealed");

  const dur = (seconds: number) => (reduced ? 0.18 : seconds);
  const wait = (seconds: number) => (reduced ? 0 : seconds);
  const opening = phase === "opening";

  useEffect(() => {
    if (phase === "gone") return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [phase]);

  const open = () => {
    if (phase !== "sealed") return;
    setPhase("opening");
    window.setTimeout(() => setPhase("gone"), reduced ? 220 : 900);
  };

  if (phase === "gone") return null;

  return (
    <motion.div
      className="story-room fixed inset-0 z-50 flex items-center justify-center bg-ink px-6"
      initial={{ opacity: 1 }}
      animate={{ opacity: opening ? 0 : 1 }}
      transition={{
        duration: dur(0.45),
        delay: opening ? wait(0.3) : 0,
        ease: EASE,
      }}
    >
      <motion.button
        type="button"
        onClick={open}
        aria-label={`${envelope.greeting} ${envelope.title} ${envelope.year} — open the card`}
        className="relative aspect-[5/8] w-[min(88vw,360px,47svh)] bg-[#ece1cd] text-ink shadow-[0_34px_70px_-30px_rgba(0,0,0,0.95)]"
        initial={{ opacity: 0, y: 16 }}
        animate={
          opening
            ? { opacity: 0, y: -14, scale: 1.05 }
            : { opacity: 1, y: 0, scale: 1 }
        }
        transition={{
          duration: opening ? dur(0.62) : dur(0.85),
          delay: opening ? wait(0.16) : 0,
          ease: EASE,
        }}
      >
        {/* The folds of the envelope, nothing more. */}
        <svg
          aria-hidden
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 100 160"
          preserveAspectRatio="none"
          fill="none"
        >
          <path d="M0 0 50 72 100 0Z" fill="#f2e8d6" fillOpacity="0.75" />
          <path d="M0 160 50 72 100 160Z" fill="#241a1b" fillOpacity="0.03" />
          <path
            d="M0 0 50 72 100 0M0 160 50 72 100 160"
            stroke="#241a1b"
            strokeOpacity="0.13"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        <span className="absolute inset-x-0 top-[10%] flex flex-col items-center gap-1 px-6">
          <span className="font-sans text-[0.7rem] tracking-[0.24em] text-[#8a6a34] uppercase">
            {envelope.to}
          </span>
          <span className="mt-3 font-serif text-[1.45rem] leading-none text-[#5a2740] italic">
            {envelope.greeting}
          </span>
          <span className="mt-1 font-serif text-[clamp(1.85rem,8.6vw,2.3rem)] leading-[1.06] text-[#5a2740]">
            {envelope.title}
          </span>
          <span className="mt-2.5 font-sans text-[0.72rem] tracking-[0.36em] text-[#8a6a34]">
            {envelope.year}
          </span>
        </span>

        <motion.span
          className="absolute top-[45%] left-1/2 -translate-x-1/2 -translate-y-1/2"
          animate={
            opening ? { opacity: 0, scale: 0.55 } : { opacity: 1, scale: 1 }
          }
          transition={{ duration: dur(0.34), ease: EASE }}
        >
          <WaxSeal size={124} />
        </motion.span>

        <motion.span
          className="absolute inset-x-0 bottom-[7%] font-sans text-[0.8rem] tracking-[0.22em] text-[#7a6552] lowercase"
          animate={{ opacity: opening ? 0 : 1 }}
          transition={{ duration: dur(0.25), ease: EASE }}
        >
          {envelope.hint}
        </motion.span>
      </motion.button>
    </motion.div>
  );
}
