import React from "react";

interface Props {
  searchTerm: string;
  onSearchChange: (v: string) => void;
}

const NAV = [
  { label: "Ringkasan", href: "#ringkasan" },
  { label: "Perbandingan", href: "#perbandingan" },
];

export const TopBar: React.FC<Props> = ({ searchTerm, onSearchChange }) => (
  <header className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b border-line">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center gap-4">
      {/* Logo */}
      <a href="#top" className="flex items-center gap-2 shrink-0">
        <span className="grid place-items-center h-8 w-8 rounded-lg bg-dev-greenBright text-white text-lg shadow-sm">
          🪙
        </span>
        <span className="text-[17px] text-ink-900 font-medium tracking-tight">
          Logam&nbsp;Mulia
        </span>
      </a>

      {/* Nav */}
      <nav className="hidden md:flex items-center gap-1 ml-2">
        {NAV.map((n) => (
          <a
            key={n.href}
            href={n.href}
            className="px-3 py-2 text-sm text-ink-700 hover:text-dev-blue hover:bg-surface rounded-full transition"
          >
            {n.label}
          </a>
        ))}
      </nav>

      {/* Search (fungsional) */}
      <div className="ml-auto flex items-center gap-2">
        <div className="relative hidden sm:block">
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-400 text-sm">
            🔍
          </span>
          <input
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Cari sumber harga…"
            className="h-9 w-44 lg:w-64 pl-9 pr-3 rounded-full bg-surface border border-transparent text-sm text-ink-900 placeholder:text-ink-400 outline-none focus:bg-white focus:border-dev-blue focus:ring-2 focus:ring-blue-100 transition"
          />
        </div>

        <a
          href="https://logam-mulia-api.iamutaki.workers.dev/api/docs"
          target="_blank"
          rel="noreferrer"
          className="hidden sm:inline-flex items-center gap-1 h-9 px-4 rounded-full border border-line text-sm text-ink-700 hover:bg-surface hover:border-ink-400 transition"
        >
          API Docs <span className="text-ink-400">↗</span>
        </a>
      </div>
    </div>
  </header>
);