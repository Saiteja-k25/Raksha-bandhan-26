'use client';

import type { Story } from '../_data/story';
import { RevealGroup, RevealItem } from './Reveal';
import { StoryImage } from './StoryImage';

type HeroProps = {
  hero: Story['hero'];
  /** Seconds to wait so the copy lands as the opening curtain lifts. */
  entranceDelay?: number;
};

export function Hero({ hero, entranceDelay = 0 }: HeroProps) {
  return (
    <header className="relative min-h-[100svh] w-full overflow-hidden">
      <StoryImage
        photo={hero.background}
        priority
        sizes="(max-width: 36rem) 100vw, 576px"
      />

      {/*
        The copy sits over the quiet upper half of the photograph, so the
        faces at the bottom of the frame are never covered. Contrast comes
        from a gradient behind the words only, not a wash over the picture.
      */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-[74%] bg-gradient-to-b from-ink/95 via-ink/70 to-transparent"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-ink to-transparent"
      />

      <RevealGroup
        onMount
        delay={entranceDelay}
        stagger={0.14}
        className="relative flex min-h-[100svh] flex-col justify-start px-6 pt-[clamp(3.5rem,11svh,6rem)] sm:px-10"
      >
        <RevealItem as="p" className="font-sans text-[0.72rem] tracking-[0.3em] text-brass uppercase">
          {hero.eyebrow}
        </RevealItem>

        <RevealItem as="div">
          <h1 className="mt-4 max-w-[13ch] text-balance font-serif text-[clamp(2.05rem,9.4vw,2.9rem)] leading-[1.02] tracking-[-0.01em] text-ivory">
            {hero.title}
          </h1>
        </RevealItem>

        <RevealItem as="div">
          <div className="mt-6 max-w-[34ch] space-y-2.5">
            {hero.lines.map((line) => (
              <p key={line} className="text-balance font-sans text-[0.92rem] leading-[1.6] text-ivory-soft">
                {line}
              </p>
            ))}
          </div>
        </RevealItem>
      </RevealGroup>
    </header>
  );
}
