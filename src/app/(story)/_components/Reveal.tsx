'use client';

import { motion, type Variants } from 'motion/react';
import type { ReactNode } from 'react';

/** One ease for the whole story. */
export const EASE = [0.16, 1, 0.3, 1] as const;

const TAGS = {
  div: motion.div,
  section: motion.section,
  ul: motion.ul,
  li: motion.li,
  figure: motion.figure,
  header: motion.header,
  footer: motion.footer,
  p: motion.p,
} as const;

type Tag = keyof typeof TAGS;

const container = (stagger: number, delay: number): Variants => ({
  hidden: {},
  shown: { transition: { delayChildren: delay, staggerChildren: stagger } },
});

const item = (distance: number, duration: number): Variants => ({
  hidden: { opacity: 0, y: distance },
  shown: { opacity: 1, y: 0, transition: { duration, ease: EASE } },
});

type GroupProps = {
  children: ReactNode;
  className?: string;
  as?: Tag;
  /** Seconds between children. */
  stagger?: number;
  delay?: number;
  /** Animate on mount instead of on scroll into view. */
  onMount?: boolean;
  /** How much of the group must be visible before it enters. */
  amount?: number;
};

/**
 * Wraps a set of <RevealItem> children so they enter in a small stagger.
 *
 * Reduced motion is handled two ways, both of them outside React state so
 * the server and the browser always render the same markup:
 *   • <MotionConfig reducedMotion="user"> makes Motion apply transforms instantly.
 *   • a CSS rule on [data-reveal] cancels the initial offset before first paint.
 */
export function RevealGroup({
  children,
  className,
  as = 'div',
  stagger = 0.08,
  delay = 0,
  onMount = false,
  amount = 0.25,
}: GroupProps) {
  const Tag = TAGS[as] as typeof motion.div;

  const trigger = onMount
    ? { animate: 'shown' as const }
    : { whileInView: 'shown' as const, viewport: { once: true, amount } };

  return (
    <Tag className={className} initial="hidden" variants={container(stagger, delay)} {...trigger}>
      {children}
    </Tag>
  );
}

type ItemProps = {
  children: ReactNode;
  className?: string;
  as?: Tag;
  /** Rise distance in pixels. Transform only — never blur, never rotation. */
  distance?: number;
  duration?: number;
};

/** A single member of a <RevealGroup>. Opacity and translate only. */
export function RevealItem({
  children,
  className,
  as = 'div',
  distance = 18,
  duration = 0.75,
}: ItemProps) {
  const Tag = TAGS[as] as typeof motion.div;

  return (
    <Tag data-reveal className={className} variants={item(distance, duration)}>
      {children}
    </Tag>
  );
}
