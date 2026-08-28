/**
 * A lit diya, drawn rather than photographed — the thread comes down the
 * centre of the page and ends in its flame. Decorative; the closing line
 * beneath it carries the meaning.
 */
export function Diya() {
  return (
    <div aria-hidden className="flex justify-center">
      <svg width="150" height="190" viewBox="0 0 120 152" fill="none">
        <defs>
          <radialGradient id="diya-glow" cx="0.5" cy="0.52" r="0.5">
            <stop offset="0" stopColor="#e8a24a" stopOpacity="0.34" />
            <stop offset="0.45" stopColor="#d9822b" stopOpacity="0.12" />
            <stop offset="1" stopColor="#d9822b" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="flame" x1="60" y1="58" x2="60" y2="98" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#ffe6b0" />
            <stop offset="0.45" stopColor="#f0a83f" />
            <stop offset="1" stopColor="#c9611c" />
          </linearGradient>
          <linearGradient id="clay" x1="26" y1="100" x2="94" y2="130" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#c99a4e" />
            <stop offset="0.5" stopColor="#a06f34" />
            <stop offset="1" stopColor="#6f4820" />
          </linearGradient>
          <linearGradient id="oil" x1="30" y1="102" x2="90" y2="112" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#7d5426" />
            <stop offset="1" stopColor="#4d3016" />
          </linearGradient>
        </defs>

        {/* The light the flame throws into the room. */}
        <circle cx="60" cy="82" r="60" fill="url(#diya-glow)" />

        {/* The thread arrives and becomes the flame. */}
        <path d="M60 0c0 16-2 26 0 40" stroke="#b9873f" strokeWidth="1.2" strokeLinecap="round" strokeOpacity="0.5" />

        <path
          d="M60 44c9 13 13 22 9 31-3 7-15 7-18 0-4-9 0-18 9-31Z"
          fill="url(#flame)"
        />
        <path d="M60 62c4 7 6 12 4 16-2 4-7 4-8 0-2-4 0-9 4-16Z" fill="#fff3d4" fillOpacity="0.75" />

        <path d="M60 88v10" stroke="#3a2410" strokeWidth="2" strokeLinecap="round" />

        {/* The lamp. */}
        <path d="M26 102c0-5 68-5 68 0 0 13-13 24-34 24s-34-11-34-24Z" fill="url(#clay)" />
        <ellipse cx="60" cy="102" rx="34" ry="6" fill="url(#oil)" />
        <path d="M26 102c0-5 68-5 68 0" stroke="#e2bd7c" strokeOpacity="0.5" strokeWidth="1.1" />
        <path d="M44 126c5 5 27 5 32 0" stroke="#4a2f14" strokeOpacity="0.55" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    </div>
  );
}
