"use client";

export default function TopBar() {
  return (
    <header className="sticky top-0 z-20 flex h-14 shrink-0 items-center justify-between gap-4 bg-spotify-base/80 px-6 backdrop-blur-md">
      <div className="flex items-center gap-3">
        <button
          type="button"
          className="flex h-8 w-8 items-center justify-center rounded-full bg-black/40 text-spotify-subdued transition hover:bg-black/60 hover:text-white"
          aria-label="Go back"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          className="flex h-8 w-8 items-center justify-center rounded-full bg-black/40 text-spotify-subdued transition hover:bg-black/60 hover:text-white"
          aria-label="Go forward"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      <div className="hidden max-w-md flex-1 sm:block">
        <div className="flex items-center gap-3 rounded-full bg-white/10 px-4 py-2.5 transition focus-within:bg-white/15">
          <SearchIcon className="h-4 w-4 shrink-0 text-spotify-subdued" />
          <input
            type="text"
            placeholder="What do you want to play?"
            className="w-full bg-transparent text-sm text-white placeholder:text-spotify-subdued outline-none"
          />
        </div>
      </div>

      <button
        type="button"
        className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-indigo-700 text-xs font-bold text-white"
        aria-label="Profile"
      >
        U
      </button>
    </header>
  );
}

function ChevronLeft({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M14.6 18.4 8.2 12l6.4-6.4 1.4 1.4-5 5 5 5-1.4 1.4z" />
    </svg>
  );
}

function ChevronRight({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="m9.4 18.4-1.4-1.4 5-5-5-5 1.4-1.4 6.4 6.4-6.4 6.4z" />
    </svg>
  );
}

function SearchIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M10.533 1.279c-5.18 0-9.407 4.14-9.407 9.279s4.226 9.279 9.407 9.279c2.234 0 4.29-.77 5.907-2.058l4.353 4.353a1 1 0 1 0 1.414-1.414l-4.344-4.344a9.157 9.157 0 0 0 2.077-5.805c0-5.14-4.226-9.28-9.407-9.28zm-6.407 9.279c0-3.548 2.875-6.427 6.407-6.427s6.407 2.879 6.407 6.427a6.401 6.401 0 0 1-12.814 0z" />
    </svg>
  );
}
