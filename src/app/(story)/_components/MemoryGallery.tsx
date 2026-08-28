'use client';

import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useId, useState } from 'react';
import type { MemoryCard, Story } from '../_data/story';
import { EASE, RevealGroup, RevealItem } from './Reveal';
import { StoryImage } from './StoryImage';
import { Thread } from './Thread';

export function MemoryGallery({ gallery }: { gallery: Story['gallery'] }) {
  return (
    <section aria-labelledby="memories-heading" className="px-6 sm:px-10">
      <RevealGroup className="mb-10" stagger={0.1}>
        <RevealItem as="p" className="font-sans text-[0.68rem] tracking-[0.3em] text-brass uppercase">
          {gallery.eyebrow}
        </RevealItem>
        <RevealItem as="div">
          <h2
            id="memories-heading"
            className="mt-3 font-serif text-[clamp(1.75rem,7.5vw,2.4rem)] leading-tight text-ivory"
          >
            {gallery.heading}
          </h2>
        </RevealItem>
        {gallery.intro ? (
          <RevealItem as="p" className="mt-3 font-sans text-[0.9rem] text-ivory-soft/75">
            {gallery.intro}
          </RevealItem>
        ) : null}
      </RevealGroup>

      <ul className="list-none space-y-0">
        {gallery.memories.map((memory, index) => (
          <li key={memory.photo.src + memory.label}>
            <MemoryFrame memory={memory} />
            {index < gallery.memories.length - 1 ? <Thread className="h-20" /> : null}
          </li>
        ))}
      </ul>
    </section>
  );
}

function MemoryFrame({ memory }: { memory: MemoryCard }) {
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();
  const noteId = useId();

  return (
    <RevealGroup as="figure" stagger={0.09} amount={0.2}>
      <RevealItem distance={26} duration={0.85}>
        {/* A print: ivory mat, deep bottom margin, weight underneath it. */}
        <div className="bg-[#ece1cd] p-[3.5%] pb-[9%] shadow-[0_22px_48px_-22px_rgba(0,0,0,0.85)]">
          <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#241a1b]">
            <StoryImage photo={memory.photo} sizes="(max-width: 36rem) 92vw, 520px" />
          </div>
        </div>
      </RevealItem>

      <RevealItem as="div">
        <figcaption className="mt-5">
          <h3 className="font-serif text-[1.15rem] leading-snug text-ivory">{memory.label}</h3>
          {memory.caption ? (
            <p className="mt-1 font-sans text-[0.78rem] tracking-[0.12em] text-ivory-soft/55 uppercase">
              {memory.caption}
            </p>
          ) : null}

          {memory.note ? (
            <>
              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                aria-controls={noteId}
                aria-label={
                  open ? `Hide the note about ${memory.label}` : `Read the note about ${memory.label}`
                }
                className="mt-3 -ml-1 inline-flex min-h-[44px] items-center gap-2 px-1 font-sans text-[0.8rem] text-brass"
              >
                <span aria-hidden className="h-px w-5 bg-brass/70" />
                {open ? 'Close the note' : 'A note'}
              </button>

              <AnimatePresence initial={false}>
                {open ? (
                  <motion.p
                    id={noteId}
                    initial={reduced ? { opacity: 1 } : { opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduced ? { opacity: 1 } : { opacity: 0, y: -6 }}
                    transition={{ duration: reduced ? 0 : 0.45, ease: EASE }}
                    className="max-w-[38ch] border-l border-brass/35 pl-4 font-serif text-[1.02rem] leading-relaxed text-ivory-soft"
                  >
                    {memory.note}
                  </motion.p>
                ) : null}
              </AnimatePresence>
            </>
          ) : null}
        </figcaption>
      </RevealItem>
    </RevealGroup>
  );
}
