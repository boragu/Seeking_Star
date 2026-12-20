import type { ReactNode } from "react";

export function EmptyState({
  title,
  description,
  action,
  dark = false,
}: {
  title: string;
  description?: string;
  action: ReactNode;
  dark?: boolean;
}) {
  return (
    <main
      id="main-content"
      className="grid min-h-[calc(100dvh-76px)] place-items-center px-6 py-16 text-center"
    >
      <div className="max-w-md">
        <h1 className="font-display text-3xl font-bold tracking-[-0.03em]">{title}</h1>
        {description && (
          <p className={dark ? "mt-3 text-sm leading-6 text-cream/65" : "mt-3 text-sm leading-6 text-stone-500"}>
            {description}
          </p>
        )}
        <div className="mt-7 flex justify-center">{action}</div>
      </div>
    </main>
  );
}
