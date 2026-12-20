import { useState } from "react";
import type { RankedDestination } from "../../../lib/recommendationEngine";
import { DestinationCard } from "./DestinationCard";

export function DestinationListView({
  items,
  selectedId,
  onSelect,
}: {
  items: RankedDestination[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}) {
  const [filter, setFilter] = useState<"all" | "recommended" | "camping" | "accessible">("all");

  const filteredItems = items.filter((item) => {
    if (filter === "recommended") return (item.analysis.total ?? 0) >= 60;
    if (filter === "camping") return (item.nearbyCampgrounds?.length ?? 0) > 0;
    if (filter === "accessible") return Boolean(item.accessible);
    return true;
  });

  const filters: Array<{ key: typeof filter; label: string }> = [
    { key: "all", label: `전체 (${items.length})` },
    { key: "recommended", label: "추천 순위권" },
    { key: "camping", label: "캠핑 연계" },
    { key: "accessible", label: "무장애 편의" },
  ];

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line bg-white/60 p-4 shadow-xs">
        <div>
          <h2 className="font-display text-[16px] font-bold tabular-nums text-ink">
            추천 관측지 ({filteredItems.length}곳)
          </h2>
          <p className="mt-0.5 text-[11px] text-stone-500">
            혼잡 분산도, 이동 시간, 인근 캠핑장을 합산한 순위입니다.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1 rounded-lg border border-line/60 bg-paper/80 p-1">
          {filters.map((item) => (
            <button
              key={item.key}
              type="button"
              aria-pressed={filter === item.key}
              onClick={() => setFilter(item.key)}
              className={`rounded px-2.5 py-1.5 text-[11px] font-bold tabular-nums transition-colors ${
                filter === item.key ? "bg-teal text-white shadow-xs" : "text-stone-600 hover:text-ink"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3.5 max-sm:grid-cols-1">
        {filteredItems.map((item) => {
          const originalRank = items.findIndex((candidate) => candidate.id === item.id) + 1;
          return (
            <DestinationCard
              key={item.id}
              destination={item}
              rank={originalRank}
              isSelected={item.id === selectedId}
              onSelect={onSelect}
            />
          );
        })}
      </div>

      {filteredItems.length === 0 && (
        <div className="rounded-xl border border-line bg-white/40 p-8 text-center text-[12px] text-stone-500">
          선택한 필터 조건에 해당하는 관측지가 없습니다.
        </div>
      )}
    </section>
  );
}
