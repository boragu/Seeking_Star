import type { Navigate } from "../../app/navigation";
import { cn } from "../../lib/cn";

export function AppBrand({ navigate, compact = false }: { navigate: Navigate; compact?: boolean }) {
  return (
    <button
      className={cn(
        "inline-flex items-center bg-transparent font-display font-bold leading-none text-cream transition-opacity duration-150 hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold",
        compact ? "text-lg" : "text-[26px] max-md:text-[21px]"
      )}
      onClick={() => navigate("/")}
      type="button"
      aria-label="별보러간다 홈"
    >
      별보러간다
    </button>
  );
}
