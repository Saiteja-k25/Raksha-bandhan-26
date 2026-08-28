const BLOB =
  'M72.37 33.84Q75 40 72.37 46.16Q69.75 52.32 67.25 58.54Q64.75 64.75 58.54 67.25Q52.32 69.75 46.16 72.37Q40 75 33.84 72.37Q27.68 69.75 21.46 67.25Q15.25 64.75 12.75 58.54Q10.25 52.32 7.63 46.16Q5 40 7.63 33.84Q10.25 27.68 12.75 21.46Q15.25 15.25 21.46 12.75Q27.68 10.25 33.84 7.63Q40 5 46.16 7.63Q52.32 10.25 58.54 12.75Q64.75 15.25 67.25 21.46Q69.75 27.68 72.37 33.84Z';

/** The wax seal holding the envelope shut, with the rakhi thread across it. */
export function WaxSeal({ size = 88 }: { size?: number }) {
  return (
    <svg
      aria-hidden
      width={size}
      height={size}
      viewBox="0 0 80 80"
      fill="none"
      className="drop-shadow-[0_6px_14px_rgba(36,26,27,0.35)]"
    >
      <defs>
        <radialGradient id="wax" cx="0.38" cy="0.32" r="0.78">
          <stop offset="0" stopColor="#8e2c34" />
          <stop offset="0.6" stopColor="#651f2c" />
          <stop offset="1" stopColor="#40121e" />
        </radialGradient>
        <linearGradient id="medallion" x1="26" y1="26" x2="54" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#e0b565" />
          <stop offset="0.55" stopColor="#b9873f" />
          <stop offset="1" stopColor="#8a6128" />
        </linearGradient>
      </defs>

      {/* The thread runs behind the wax and out to both sides. */}
      <path d="M2 40h16M62 40h16" stroke="#8a3b3b" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="12" cy="40" r="2.4" fill="#b9873f" />
      <circle cx="68" cy="40" r="2.4" fill="#b9873f" />

      <path d={BLOB} fill="url(#wax)" />
      <path d={BLOB} stroke="#2b0d15" strokeOpacity="0.35" strokeWidth="0.8" />

      <circle cx="40" cy="40" r="14" fill="url(#medallion)" />
      <circle cx="40" cy="40" r="14" stroke="#6d4a1c" strokeOpacity="0.6" strokeWidth="0.7" />
      <circle cx="40" cy="40" r="8.6" stroke="#4a2f12" strokeOpacity="0.45" strokeWidth="0.7" />
      <circle cx="40" cy="40" r="3.1" fill="#5b1d2a" />
      {[0, 60, 120, 180, 240, 300].map((deg) => {
        const rad = (deg * Math.PI) / 180;
        return (
          <circle
            key={deg}
            cx={40 + 11.4 * Math.cos(rad)}
            cy={40 + 11.4 * Math.sin(rad)}
            r="1.15"
            fill="#4a2f12"
            fillOpacity="0.55"
          />
        );
      })}
    </svg>
  );
}
