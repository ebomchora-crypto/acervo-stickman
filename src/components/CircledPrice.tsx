export default function CircledPrice({ rs, n, c }: { rs: string; n: string; c: string }) {
  return (
    <span className="relative mt-1.5 inline-block w-max px-3.5 py-1.5">
      <span className="relative z-10 flex items-baseline font-display font-extrabold leading-none tracking-tight text-bone-100">
        <span className="mr-1 mt-1 text-xl">{rs}</span>
        <span className="text-[56px] sm:text-[64px]">{n}</span>
        <span className="mt-1.5 text-2xl">,{c}</span>
      </span>
      <svg
        aria-hidden="true"
        viewBox="0 0 220 110"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -inset-3.5 h-[calc(100%+28px)] w-[calc(100%+28px)] overflow-visible"
      >
        <path
          className="circled-path"
          d="M160 14C118 2 40 6 16 36c-22 28 6 62 70 66 66 4 122-14 126-46 3-24-30-40-78-44"
          stroke="#FF4A1C"
          strokeWidth="3.5"
          fill="none"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}
