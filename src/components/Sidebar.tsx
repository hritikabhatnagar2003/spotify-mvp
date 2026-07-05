"use client";

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const navItems = [
  { id: "home", label: "Home", icon: HomeIcon },
  { id: "search", label: "Search", icon: SearchIcon },
  { id: "library", label: "Your Library", icon: LibraryIcon },
];

const secondaryNavItems = [
  { id: "create", label: "Create Playlist", icon: PlusIcon },
  { id: "liked", label: "Liked Songs", icon: HeartIcon },
];

const playlists = [
  { id: "coding", name: "Coding Focus", active: true, gradient: "from-violet-600 to-indigo-900" },
  { id: "deep", name: "Deep Work", active: false, gradient: "from-slate-600 to-slate-900" },
  { id: "debug", name: "Late Night Debug", active: false, gradient: "from-indigo-600 to-purple-900" },
  { id: "flow", name: "Flow State", active: false, gradient: "from-emerald-600 to-teal-900" },
  { id: "algo", name: "Algorithm Study", active: false, gradient: "from-rose-600 to-orange-900" },
];

export default function Sidebar({ activeTab, onTabChange }: SidebarProps) {
  return (
    <aside className="flex h-full w-[72px] shrink-0 flex-col items-center gap-2 bg-black py-4 lg:w-[240px] lg:items-stretch lg:px-3">
      {/* Brand Logo - Spotify along with logo */}
      <div className="mb-6 flex items-center justify-center lg:justify-start lg:px-3 lg:pt-2">
        <SpotifyLogo />
        <span className="ml-3 hidden text-xl font-black tracking-tight text-white lg:inline">
          Spotify
        </span>
      </div>

      {/* Main nav */}
      <nav className="flex w-full flex-col gap-1">
        {navItems.map(({ id, label, icon: Icon }) => {
          const active = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onTabChange(id)}
              title={label}
              className={`group flex w-full items-center gap-4 rounded-lg px-3 py-3 transition-colors lg:py-2.5 ${
                active
                  ? "bg-white/10 text-white"
                  : "text-spotify-subdued hover:text-white"
              }`}
            >
              <Icon className="mx-auto h-6 w-6 shrink-0 lg:mx-0" />
              <span className="hidden text-sm font-semibold lg:inline">{label}</span>
            </button>
          );
        })}
      </nav>

      {/* Spacing and Secondary nav */}
      <div className="mt-4 flex w-full flex-col gap-1 border-t border-white/5 pt-4">
        {secondaryNavItems.map(({ id, label, icon: Icon }) => {
          const active = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onTabChange(id)}
              title={label}
              className={`group flex w-full items-center gap-4 rounded-lg px-3 py-3 transition-colors lg:py-2.5 ${
                active
                  ? "bg-white/10 text-white"
                  : "text-spotify-subdued hover:text-white"
              }`}
            >
              <Icon className="mx-auto h-6 w-6 shrink-0 lg:mx-0" />
              <span className="hidden text-sm font-semibold lg:inline">{label}</span>
            </button>
          );
        })}
      </div>

      {/* Divider + playlists — desktop only */}
      <div className="mt-4 hidden min-h-0 flex-1 flex-col overflow-hidden lg:flex">
        <div className="mb-2 flex items-center justify-between px-3">
          <span className="text-[11px] font-bold uppercase tracking-widest text-spotify-muted">
            Playlists
          </span>
          <button
            type="button"
            className="rounded p-0.5 text-spotify-subdued transition hover:bg-white/10 hover:text-white"
            aria-label="Create playlist"
          >
            <PlusIcon className="h-4 w-4" />
          </button>
        </div>
        <ul className="scrollbar-thin flex-1 space-y-0.5 overflow-y-auto pb-4">
          {playlists.map(({ id, name, active, gradient }) => {
            const isTabActive = activeTab === id;
            return (
              <li key={id}>
                <button
                  type="button"
                  onClick={() => onTabChange(id)}
                  className={`flex w-full items-center gap-3 rounded-md px-2 py-2 text-left transition-colors ${
                    isTabActive
                      ? "bg-white/10 text-white"
                      : "text-spotify-subdued hover:text-white"
                  }`}
                >
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded bg-gradient-to-br ${gradient}`}
                  >
                    <MusicNoteIcon className="h-3.5 w-3.5 text-white/80" />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium">{name}</p>
                    <p className="truncate text-[11px] text-spotify-muted">Playlist · You</p>
                  </div>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </aside>
  );
}

function SpotifyLogo() {
  return (
    <svg viewBox="0 0 24 24" className="h-8 w-8 fill-spotify-green" aria-hidden>
      <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.402.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
    </svg>
  );
}

function HomeIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M12.5 3.247a1 1 0 0 0-1 0L4 7.577V20h4.5v-6a1 1 0 0 1 1-1h5a1 1 0 0 1 1 1v6H20V7.577l-7.5-4.33z" />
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

function LibraryIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M14.5 2.134a1 1 0 0 1 1 0l6 3.464a1 1 0 0 1 .5.866V19.5a1 1 0 0 1-1 1h-6a1 1 0 0 1-1-1V3a1 1 0 0 1 .5-.866zM16 4.732V18h4V7.041l-4-2.309zM3 22a1 1 0 0 1-1-1V3a1 1 0 0 1 2 0v18a1 1 0 0 1-1 1zM6 7a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V7z" />
    </svg>
  );
}

function PlusIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" className={className} aria-hidden>
      <path d="M8 1.5a.75.75 0 0 1 .75.75v5.5h5.5a.75.75 0 0 1 0 1.5h-5.5v5.5a.75.75 0 0 1-1.5 0v-5.5h-5.5a.75.75 0 0 1 0-1.5h5.5v-5.5A.75.75 0 0 1 8 1.5z" />
    </svg>
  );
}

function HeartIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" className={className} aria-hidden>
      <path d="M8 1.702C6.458 0 4.34.911 3.166 2.814S2.85 6.992 4.096 8.645l3.092 4.013a.75.75 0 0 0 1.2 0l3.092-4.013C12.65 6.992 13.5 4.414 12.834 2.814 11.66.911 9.542 0 8 1.702z" />
    </svg>
  );
}

function MusicNoteIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" className={className} aria-hidden>
      <path d="M9 13c0 1.105-1.12 2-2.5 2S4 14.105 4 13s1.12-2 2.5-2 2.5.895 2.5 2z" />
      <path fillRule="evenodd" d="M9 3v10H8V3h1z" clipRule="evenodd" />
      <path d="M8 2.82a1 1 0 0 1 .804-.98l3-.6A1 1 0 0 1 13 2.22V4L8 5V2.82z" />
    </svg>
  );
}
