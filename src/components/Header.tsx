interface HeaderProps {
  onLogWinClick: () => void;
  readingProgress: number;
}

export function Header({onLogWinClick, readingProgress}: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 bg-[#FFF7FA]/92 backdrop-blur-md border-b border-[#EBD9E8]">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="font-serif text-2xl font-medium tracking-tight text-[#2B1933] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9B2369]"
        >
          Always in Your Corner
        </a>

        {/* Zone 2: 4 concise single-line text links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#5E436B]"
        >
          <a
            href="#letter"
            className="whitespace-nowrap shrink-0 py-1 hover:text-[#2B1933] transition-colors duration-150 relative after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-full after:bg-gradient-to-r after:from-[#DB2777] after:to-[#9333EA] after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9B2369]"
          >
            The Letter
          </a>
          <a
            href="#promises"
            className="whitespace-nowrap shrink-0 py-1 hover:text-[#2B1933] transition-colors duration-150 relative after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-full after:bg-gradient-to-r after:from-[#DB2777] after:to-[#9333EA] after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9B2369]"
          >
            My Promises
          </a>
          <a
            href="#victories"
            className="whitespace-nowrap shrink-0 py-1 hover:text-[#2B1933] transition-colors duration-150 relative after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-full after:bg-gradient-to-r after:from-[#DB2777] after:to-[#9333EA] after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9B2369]"
          >
            Small Victories
          </a>
          <a
            href="#open-when"
            className="whitespace-nowrap shrink-0 py-1 hover:text-[#2B1933] transition-colors duration-150 relative after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-full after:bg-gradient-to-r after:from-[#DB2777] after:to-[#9333EA] after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9B2369]"
          >
            Open When
          </a>
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="shrink-0">
          <button
            type="button"
            onClick={onLogWinClick}
            className="min-h-[40px] px-5 py-2 text-sm font-medium text-white bg-gradient-to-r from-[#B82574] to-[#7E22CE] rounded-lg hover:from-[#9D1D62] hover:to-[#6B1BB5] active:scale-[0.98] transition-[filter,transform] duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9B2369]"
          >
            Log a Win
          </button>
        </div>
      </div>

      {/* Subtle pink-to-purple hairline reading depth indicator */}
      <div className="h-[2px] w-full bg-transparent overflow-hidden" aria-hidden="true">
        <div
          className="h-full bg-gradient-to-r from-[#EC4899] via-[#C0267A] to-[#9333EA] origin-left transition-transform duration-150 ease-out"
          style={{transform: `scaleX(${readingProgress})`}}
        />
      </div>
    </header>
  );
}
