import { cn } from "../../lib/cn";

export interface AiBadgeProps {
  label?: string;
  className?: string;
  variant?: "teal" | "gold" | "dark" | "subtle";
  size?: "sm" | "md";
}

export function AiBadge({
  label = "요약 안내",
  className,
  variant = "teal",
  size = "sm",
}: AiBadgeProps) {
  const variantStyles = {
    teal: "bg-teal/10 text-teal border-teal/20",
    gold: "bg-amber-100/80 text-amber-900 border-amber-300",
    dark: "bg-white/10 text-gold-light border-white/20",
    subtle: "bg-stone-100 text-stone-600 border-stone-200",
  };

  const sizeStyles = {
    sm: "px-1.5 py-0.5 text-[10px]",
    md: "px-2 py-0.5 text-[11px]",
  };

  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center whitespace-nowrap select-none rounded border font-sans font-semibold leading-none tracking-tight",
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
    >
      {label}
    </span>
  );
}
