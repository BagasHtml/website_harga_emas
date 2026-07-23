import React from "react";

interface Props {
  onClick: () => void;
  loading: boolean;
  variant?: "primary" | "icon" | "ghost";
}

export const RefreshButton: React.FC<Props> = ({ onClick, loading, variant = "primary" }) => {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full font-medium transition select-none disabled:opacity-60";

  if (variant === "icon") {
    return (
      <button
        onClick={onClick}
        disabled={loading}
        title="Perbarui harga"
        className={`${base} h-9 w-9 border border-line text-ink-700 hover:bg-surface hover:border-ink-400`}
      >
        <span className={loading ? "animate-spin inline-block" : "inline-block"}>⟳</span>
      </button>
    );
  }

  if (variant === "ghost") {
    return (
      <button
        onClick={onClick}
        disabled={loading}
        className={`${base} h-9 px-4 text-dev-blue hover:bg-blue-50`}
      >
        <span className={loading ? "animate-spin inline-block" : "inline-block"}>⟳</span>
        Perbarui
      </button>
    );
  }

  // primary — hijau Android (CTA ikonik)
  return (
    <button
      onClick={onClick}
      disabled={loading}
      className={`${base} h-11 px-6 bg-dev-green text-white text-[15px] hover:bg-dev-greenBright shadow-sm`}
    >
      <span className={loading ? "animate-spin inline-block" : "inline-block"}>⟳</span>
      {loading ? "Memperbarui…" : "Perbarui Harga"}
    </button>
  );
};