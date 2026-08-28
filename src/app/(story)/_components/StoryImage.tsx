'use client';

import Image from 'next/image';
import { useState } from 'react';
import type { StoryPhoto } from '../_data/story';

type StoryImageProps = {
  photo: StoryPhoto;
  /** Sizes hint for next/image. */
  sizes: string;
  priority?: boolean;
  className?: string;
};

/**
 * A photograph inside a frame that already has a size.
 * Holds its own loading and missing-file states so a family member
 * swapping a photo never sees a broken image icon.
 */
export function StoryImage({ photo, sizes, priority = false, className = '' }: StoryImageProps) {
  const [status, setStatus] = useState<'loading' | 'ready' | 'failed'>('loading');

  if (status === 'failed') {
    return (
      <div
        role="img"
        aria-label={photo.alt}
        className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[#2a1d1c] px-6 text-center"
      >
        <span aria-hidden className="h-px w-8 bg-brass/60" />
        <p className="font-serif text-[0.95rem] leading-snug text-ivory-soft/80">
          This photograph is not here yet.
        </p>
        <p className="font-sans text-[0.7rem] tracking-[0.14em] text-ivory-soft/45 uppercase">
          Add it to public/memories
        </p>
      </div>
    );
  }

  return (
    <>
      <div
        aria-hidden
        className={`absolute inset-0 bg-[#241a1b] transition-opacity duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          status === 'ready' ? 'opacity-0' : 'opacity-100'
        }`}
      />
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes={sizes}
        priority={priority}
        onLoad={() => setStatus('ready')}
        onError={() => setStatus('failed')}
        className={`object-cover transition-opacity duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          status === 'ready' ? 'opacity-100' : 'opacity-0'
        } ${className}`}
        style={{ objectPosition: photo.objectPosition }}
      />
    </>
  );
}
