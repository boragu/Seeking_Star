import type { ReactNode } from "react";

export function EmptyState({
  title,
  description,
  action,
  dark = false,
  as = "section",
}: {
  title: string;
  description?: string;
  action: ReactNode;
  dark?: boolean;
  as?: "main" | "section";
}) {
  const className =
    as === "main"
      ? "grid min-h-[calc(100dvh-76px)] place-items-center px-6 py-16 text-center"
      : "grid min-h-[420px] place-items-center px-6 py-12 text-center";

  const content = (
    <div className="max-w-md">
      <h1 className="font-display text-3xl font-bold tracking-[-0.03em]">{title}</h1>
      {description && (
        <p className={dark ? "mt-3 text-sm leading-6 text-cream/65" : "mt-3 text-sm leading-6 text-stone-500"}>
          {description}
        </p>
      )}
      <div className="mt-7 flex justify-center">{action}</div>
    </div>
  );

  if (as === "main") {
    return (
      <main id="main-content" className={className}>
        {content}
      </main>
    );
  }

  return <section className={className}>{content}</section>;
}
