import React from "react";

export const Footer: React.FC = () => (
  <footer className="bg-ink-900 text-white mt-16">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
      <div>
        <div className="flex items-center gap-2">
          <span className="grid place-items-center h-8 w-8 rounded-lg bg-dev-greenBright text-lg">
            🪙
          </span>
          <span className="font-medium">Logam Mulia</span>
        </div>
        <p className="mt-3 text-sm text-white/60 leading-relaxed">
          Dashboard perbandingan harga emas real-time dari berbagai sumber di Indonesia.
        </p>
      </div>

      <FooterCol
        title="Produk"
        links={["Ringkasan", "Perbandingan", "Sumber Harga"]}
      />
      <FooterCol
        title="Developer"
        links={["Dokumentasi API", "Status", "GitHub"]}
      />
      <FooterCol
        title="Legal"
        links={["Privasi", "Ketentuan", "Disclaimer"]}
      />
    </div>

    <div className="border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-wrap items-center justify-between gap-3 text-xs text-white/50">
        <span>© {new Date().getFullYear()} Logam Mulia. Data bersifat informatif.</span>
        <span>Dibangun dengan React + Bun</span>
      </div>
    </div>
  </footer>
);

const FooterCol: React.FC<{ title: string; links: string[] }> = ({ title, links }) => (
  <div>
    <h4 className="text-sm font-medium text-white/90">{title}</h4>
    <ul className="mt-3 space-y-2">
      {links.map((l) => (
        <li key={l}>
          <a href="#top" className="text-sm text-white/60 hover:text-white transition">
            {l}
          </a>
        </li>
      ))}
    </ul>
  </div>
);