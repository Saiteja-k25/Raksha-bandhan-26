# Raksha Bandhan 2026 — a private story page

A single-page memory site for Nimmu and Arpita, from Tikku.
Next.js App Router, TypeScript, Tailwind CSS, Motion.

```bash
npm install
npm run dev
```

Then open http://localhost:3000

## Changing anything

Everything a family member would want to change lives in one file:

**`src/app/(story)/_data/story.ts`**

| Field | What it controls |
| --- | --- |
| `occasion` | The name of the day, used in the page title |
| `sender` | Who the page is from |
| `recipients` | Who it is for — used in the page title |
| `envelope` | The sealed card the reader taps to come in: `to`, `greeting`, `title`, `year`, `hint` |
| `interludes` | Short notes hung on the thread between chapters (`afterHero`, `beforeMessage`). Delete one to skip it |
| `hero.eyebrow` / `hero.title` | The small line and the big title |
| `hero.lines` | The two or three memory lines under the title |
| `hero.background` | The photograph behind the title |
| `gallery.eyebrow` / `gallery.heading` | The small line and heading above the photographs |
| `gallery.memories[]` | Each framed photo: `label`, `caption`, `photo`, optional `note` |
| `message.heading` / `ritual` / `promise` / `signoff` | The ivory message card |
| `finale.line` / `footnote` | The closing line. Add an optional `finale.photo` if you get a group photograph |
| `share.label` / `title` / `text` | The discreet share link at the very bottom |

## Adding photographs

1. Drop the file into `public/memories/`.
2. Point a `photo.src` at it, e.g. `/memories/car-1998.jpeg`.
3. Write a real sentence for `alt` — it is read aloud to anyone who cannot see it.
4. If a face gets cropped, nudge `objectPosition`. `'50% 40%'` means centred
   horizontally and slightly above the middle; raise the second number to keep
   more of the bottom of the photo.

Adding a memory is one new entry in `gallery.memories` — two to four reads best.
Use each photograph once; a repeat is obvious on a page this short.

## Photographs, once each

There are three photographs and each appears exactly once — the garden behind
the title, Nimmu tying the rakhi, and Arpita outside with everyone. Nothing is
reused. If you add a fourth, the natural place is `finale.photo`, which the
finale renders only when it is there.

## The way in

The page opens on a sealed envelope. Nothing happens until the reader taps it —
the whole card is one button, so a tap, Enter or Space all work. Change what it
says in `envelope`; it is the only thing that gates the story.

## Notes

- The page is marked `noindex` — it is a private gift, not a public page.
- Motion is transform and opacity only, and readers with reduced motion
  turned on see the final state of every section immediately.
