/** Custom wordmark. Swap for an official asset via site.logoImage if needed. */
export default function Logo() {
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg
        viewBox="0 0 40 40"
        className="h-9 w-9 shrink-0 text-gold"
        aria-hidden="true"
        fill="none"
      >
        <path
          d="M20 1.5 36.5 11v18L20 38.5 3.5 29V11Z"
          stroke="currentColor"
          strokeOpacity="0.45"
          strokeWidth="1.1"
        />
        <path
          d="M13.5 26 19 14l4 8 3-5 4 9"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="font-display text-[1.05rem] font-bold tracking-[-0.02em] text-white">
        Webber <span className="text-gold">Tech</span>
      </span>
    </span>
  )
}