import { RefreshCw } from "lucide-react";

interface RefreshButtonProps {
  onClick: () => void;
  loading: boolean;
  variant?: "icon" | "full";
}

export const RefreshButton: React.FC<RefreshButtonProps> = ({ onClick, loading, variant = "full" }) => {
  const btnClass = variant === "icon" 
    ? "p-2 rounded-full hover:bg-gray-100 transition" 
    : "px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition flex items-center gap-2";

  return (
    <button 
      onClick={onClick} 
      disabled={loading}
      className={`${btnClass} ${loading ? "opacity-50 cursor-not-allowed" : ""}`}
    >
      <RefreshCw size={18} className={loading ? "animate-spin" : ""} />
      {variant === "full" && <span>Perbarui Harga</span>}
    </button>
  );
};