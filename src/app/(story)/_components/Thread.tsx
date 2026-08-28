/**
 * The connector that runs down the exact centre of the story.
 * It enters a section at the middle of its top edge and leaves at the
 * middle of its bottom edge, so the whole page reads as one thread.
 * Decorative only.
 */
type ThreadProps = {
  /** Tailwind height class for the run of thread between two sections. */
  className?: string;
};

export function Thread({ className = "h-16 sm:h-24" }: ThreadProps) {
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
