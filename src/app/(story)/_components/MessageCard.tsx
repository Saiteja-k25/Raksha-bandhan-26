'use client';

import type { Story } from '../_data/story';
import { RevealGroup, RevealItem } from './Reveal';

/**
 * One card, one thought. Ink on aged ivory so the copy is read,
 * not decoded off a photograph.
 */
export function MessageCard({ message }: { message: Story['message'] }) {
  return (
    <section aria-labelledby="message-heading" className="px-6 sm:px-10">
      <RevealGroup
        as="div"
        stagger={0.1}
        className="bg-[#ece1cd] px-7 py-10 text-ink shadow-[0_26px_60px_-28px_rgba(0,0,0,0.9)] sm:px-10 sm:py-12"
      >
        {message.heading ? (
          <RevealItem as="p" className="font-sans text-[0.66rem] tracking-[0.3em] text-[#8a6a34] uppercase">
            {message.heading}
          </RevealItem>
        ) : null}

        <RevealItem as="div">
          <span aria-hidden className={`block h-px w-10 bg-[#b9873f]/60 ${message.heading ? 'mt-6' : ''}`} />
        </RevealItem>

        <RevealItem as="div">
          <h2 id="message-heading" className="mt-6 text-balance font-serif text-[1.05rem] leading-relaxed text-[#6d5a4b]">
            {message.ritual}
          </h2>
        </RevealItem>

        <RevealItem as="p" className="mt-4 max-w-[22ch] text-balance font-serif text-[clamp(1.6rem,7vw,2.1rem)] leading-[1.15] text-[#241a1b]">
          {message.promise}
        </RevealItem>

        {message.afterword ? (
          <RevealItem as="p" className="mt-4 text-balance font-serif text-[1.05rem] leading-relaxed text-[#6d5a4b] italic">
            {message.afterword}
          </RevealItem>
        ) : null}

        <RevealItem as="p" className="mt-8 font-sans text-[0.8rem] tracking-[0.14em] text-[#8a6a34] uppercase">
          {message.signoff}
        </RevealItem>
      </RevealGroup>
    </section>
  );
}
