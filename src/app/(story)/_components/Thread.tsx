/**
 * The connector that runs down the exact centre of the story.
 * It enters a section at the middle of its top edge and leaves at the
 * middle of its bottom edge, so the whole page reads as one thread.
 * Decorative only.
 */
type ThreadProps = {
  /** Tailwind height class for the run of thread between two sections. */
  className?: string;
  variant?: 'run' | 'knot';
};

export function Thread({ className = 'h-16 sm:h-24', variant = 'run' }: ThreadProps) {
  if (variant === 'knot') {
    return (
      <div aria-hidden className="flex justify-center pt-2 pb-14">
        <svg width="64" height="132" viewBox="0 0 64 132" fill="none">
          <defs>
            <linearGradient id="thread-end" x1="32" y1="0" x2="32" y2="132" gradientUnits="userSpaceOnUse">
              <stop stopColor="#b9873f" stopOpacity="0.62" />
              <stop offset="0.55" stopColor="#b9873f" stopOpacity="0.4" />
              <stop offset="1" stopColor="#b9873f" stopOpacity="0" />
            </linearGradient>
          </defs>
          {/* The thread lets go: one slack curve, then it fades into the room. */}
          <path
            d="M32 0c0 22 3 34 0 48-4 18-14 26-13 44 1 16 9 26 7 40"
            stroke="url(#thread-end)"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        </svg>
      </div>
    );
  }

  return (
    <div aria-hidden className={`relative w-full ${className}`}>
      <svg
        className="absolute left-1/2 top-0 h-full w-[14px] -translate-x-1/2 text-brass"
        viewBox="0 0 14 100"
        preserveAspectRatio="none"
        fill="none"
      >
        <path
          d="M7 0C7 18 3 30 7 50c4 20 0 32 0 50"
          stroke="currentColor"
          strokeWidth="1.1"
          strokeLinecap="round"
          opacity="0.55"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}
