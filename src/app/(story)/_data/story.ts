/**
 * ─────────────────────────────────────────────────────────────────────
 *  EDIT THIS FILE ONLY.
 *
 *  Everything a family member might want to change — names, lines,
 *  photographs, the song — lives here. No component logic needs to be
 *  touched to personalise the story.
 *
 *  Photographs go in  public/memories/  and are referenced as  /memories/file.jpg
 *  The song goes in    public/audio/     and is referenced as  /audio/file.mp3
 * ─────────────────────────────────────────────────────────────────────
 */

/** A photograph, with the crop information needed so faces never get cut off. */
export type StoryPhoto = {
  /** Path from /public — e.g. '/memories/garden-2025.jpeg' */
  src: string;
  /** Described for someone who cannot see it. Always write a real sentence. */
  alt: string;
  /**
   * Which part of the photo to keep when the frame crops it.
   * '50% 40%' means: horizontal centre, slightly above the middle.
   * Nudge the second number down if faces get cut off at the top.
   */
  objectPosition: string;
};

export type MemoryCard = {
  /** Short label under the frame — a place, a year, a thing. Not a sentence. */
  label: string;
  /** Optional second line of context. Keep it to a few words. */
  caption?: string;
  photo: StoryPhoto;
  /** Optional. If present, the photo becomes a tap-to-reveal note. */
  note?: string;
};

/** A short note hung on the thread between two chapters. One line only. */
export type ThreadNote = {
  /** Optional small line above, in capitals. A few words. */
  eyebrow?: string;
  line: string;
};

export type Story = {
  occasion: string;
  sender: { name: string; relationship: string };
  recipients: { name: string }[];

  /** The sealed envelope the reader taps to come in. */
  envelope: {
    to: string;
    /** Small italic word above the title, e.g. 'Happy'. */
    greeting: string;
    title: string;
    year: string;
    /** The quiet instruction under the seal. */
    hint: string;
  };

  /** Optional notes hung on the thread between chapters. Leave one out to skip it. */
  interludes: {
    afterHero?: ThreadNote;
    beforeMessage?: ThreadNote;
  };

  hero: {
    /** Small line above the title. */
    eyebrow: string;
    title: string;
    /** Two or three short lines. One real memory, told plainly. */
    lines: string[];
    background: StoryPhoto;
  };

  gallery: {
    /** Small line above the heading, in capitals. A word or two. */
    eyebrow: string;
    heading: string;
    intro?: string;
    /** Two to four memories. Add or remove entries freely. */
    memories: MemoryCard[];
  };

  message: {
    /** Optional small line above. Leave it out for a quieter card. */
    heading?: string;
    /** The ritual, in one plain line. */
    ritual: string;
    /** The promise underneath it. Short enough to read in one glance. */
    promise: string;
    /** Optional last beat under the promise. Keep it very short. */
    afterword?: string;
    signoff: string;
  };


  finale: {
    /** Optional. Leave it out and the finale closes on the line alone. */
    photo?: StoryPhoto;
    /** The last line of the story. */
    line: string;
    /** The very last, quietest line. */
    footnote?: string;
  };

  share: {
    /** Shown on the discreet share link at the very bottom. */
    label: string;
    title: string;
    text: string;
  };
};

export const story: Story = {
  occasion: 'Raksha Bandhan',
  sender: { name: 'Tikku', relationship: 'Cousin brother' },
  recipients: [{ name: 'Nimmu' }, { name: 'Arpita' }],

  envelope: {
    to: 'for Nimmu & Arpita',
    greeting: 'Happy',
    title: 'Raksha Bandhan',
    year: '2026',
    hint: 'tap to open',
  },

  interludes: {
    afterHero: {
      eyebrow: 'no longer cousins',
      line: 'Somewhere on that road, you both became my sisters.',
    },
    beforeMessage: {
      eyebrow: 'and every year',
      line: 'I hope our bond only grows stronger.',
    },
  },

  hero: {
    eyebrow: 'For Nimmu & Arpita',
    title: 'Happyyy Raksha Bandhann',
    lines: [
      'Happy Raksha Bandhan, Nimmu.',
      'Of all our memories, the one I keep is teaching you to drive — the first car you ever drove, with no driving school in sight.',
      'May this bond never end, and may every year come back full of laughter, love and memories.',
    ],
    background: {
      src: '/memories/garden-2025.jpeg',
      alt: 'Tikku standing arm in arm with Nimmu in the garden outside the family home, palms and greenery behind them.',
      objectPosition: '52% 58%',
    },
  },

  gallery: {
    eyebrow: 'Last year',
    heading: 'Both my didis',
    memories: [
      {
        label: 'Nimmu',
        caption: 'Raksha Bandhan, 2025',
        photo: {
          src: '/memories/tying-the-rakhi-2025.jpeg',
          alt: 'Nimmu leaning down to tie a rakhi onto Tikku’s wrist in the hallway of the family home, both of them looking at the thread.',
          objectPosition: '55% 40%',
        },
        note: 'Same thread, same wrist, every year.',
      },
      {
        label: 'Arpita',
        caption: 'Outside, all of us',
        photo: {
          src: '/memories/arpita-2025.png',
          alt: 'Arpita standing arm in arm with Tikku and two cousins on the road outside the house, a car parked behind them.',
          objectPosition: '50% 46%',
        },
        note: 'Outside the house, all of us in one frame.',
      },
    ],
  },

  message: {
    heading: 'Eternal',
    ritual: 'A year apart, and not one thing is different.',
    promise: 'Some knots do not need tying.',
    afterword: 'Ours never did.',
    signoff: '— Tikku',
  },


  finale: {
    line: 'No distance changes home.',
    footnote: 'Wherever the three of us end up.',
  },

  share: {
    label: 'Send this to them',
    title: 'Raksha Bandhan — for Nimmu & Arpita',
    text: 'For Nimmu and Arpita, from Tikku.',
  },
};
