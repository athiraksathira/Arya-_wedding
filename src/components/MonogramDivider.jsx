export default function MonogramDivider() {
  return (
    <div
      className="my-14 md:my-20 flex items-center justify-center px-6"
      aria-hidden="true"
    >
      <div className="flex w-full max-w-md items-center gap-3 sm:gap-5">
        {/* Left Gold Gradient Line + Leaf */}
        <div className="flex flex-1 items-center">
          <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#C59B5F]/50 to-[#C59B5F]" />
          <svg
            className="ml-1.5 h-3.5 w-3.5 shrink-0 text-[#C59B5F]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M12 21C12 21 5 15.5 5 9.5C5 6 8 3 12 3C12 3 12 12 12 21Z" />
            <path d="M12 21C12 21 19 15.5 19 9.5C19 6 16 3 12 3" />
          </svg>
        </div>

        {/* Circular Monogram Emblem */}
        <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#C59B5F]/65 bg-[#FFFDF9] shadow-sm">
          <div className="absolute inset-1 rounded-full border border-[#C59B5F]/25" />
          <span className="font-serif-editorial text-sm font-semibold tracking-wider text-[#9E773D]">
            A &amp; E
          </span>
        </div>

        {/* Right Leaf + Gold Gradient Line */}
        <div className="flex flex-1 items-center">
          <svg
            className="mr-1.5 h-3.5 w-3.5 shrink-0 text-[#C59B5F]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M12 21C12 21 5 15.5 5 9.5C5 6 8 3 12 3C12 3 12 12 12 21Z" />
            <path d="M12 21C12 21 19 15.5 19 9.5C19 6 16 3 12 3" />
          </svg>
          <div className="h-[1px] w-full bg-gradient-to-l from-transparent via-[#C59B5F]/50 to-[#C59B5F]" />
        </div>
      </div>
    </div>
  );
}
