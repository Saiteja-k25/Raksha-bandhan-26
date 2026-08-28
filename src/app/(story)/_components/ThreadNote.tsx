'use client';

import type { ThreadNote as ThreadNoteData } from '../_data/story';
import { RevealGroup, RevealItem } from './Reveal';

/**
 * A small paper note hung on the thread between two chapters.
 * One short line only — it is a breath, not a section.
 */
export function ThreadNote({ note }: { note: ThreadNoteData }) {
  return (
    <RevealGroup className="flex justify-center px-6" stagger={0.07} amount={0.5}>
      <RevealItem distance={14}>
        <div className="relative w-[min(72vw,17rem)] bg-[#ece1cd] px-6 pt-8 pb-6 text-center shadow-[0_18px_40px_-22px_rgba(0,0,0,0.85)]">
          {/* The eyelet the thread passes through. */}
          <span
            aria-hidden
            className="absolute -top-[9px] left-1/2 h-[18px] w-[18px] -translate-x-1/2 rounded-full border border-[#b9873f]/70 bg-[#ece1cd]"
          />
          {note.eyebrow ? (
            <p className="font-sans text-[0.58rem] tracking-[0.26em] text-[#8a6a34] uppercase">
              {note.eyebrow}
            </p>
          ) : null}
          <p className="mt-2 text-balance font-serif text-[1.02rem] leading-snug text-[#3b2a24]">{note.line}</p>
        </div>
      </RevealItem>
    </RevealGroup>
  );
}
