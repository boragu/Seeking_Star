import { Eye, ListBullets } from "@phosphor-icons/react";

export function PlannerViewModeTabs({
  viewMode,
  onChange,
  listCount,
  selectedName,
  loading = false,
}: {
  viewMode: "list" | "detail";
  onChange: (mode: "list" | "detail") => void;
  listCount?: number;
  selectedName?: string;
  loading?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-2 border-b border-line/60 pb-2">
      <div
        className={`flex items-center gap-1.5 rounded-lg border border-line bg-paper/90 p-1 ${loading ? "opacity-75" : ""}`}
        role="group"
        aria-label="추천 결과 보기 방식"
      >
        <button
          type="button"
          aria-pressed={viewMode === "list"}
          onClick={() => onChange("list")}
          className={`flex items-center gap-1.5 rounded px-3 py-1.5 text-[12px] font-bold transition-colors cursor-pointer ${
            viewMode === "list"
              ? "bg-teal text-white shadow-xs"
              : "text-stone-600 hover:bg-white/60 hover:text-ink"
          }`}
        >
          <ListBullets size={15} />
          <span className="tabular-nums">
            {listCount !== undefined ? `추천 후보 목록 (${listCount})` : "추천 후보 목록"}
          </span>
        </button>
        <button
          type="button"
          aria-pressed={viewMode === "detail"}
          onClick={() => onChange("detail")}
          className={`flex items-center gap-1.5 rounded px-3 py-1.5 text-[12px] font-bold transition-colors cursor-pointer ${
            viewMode === "detail"
              ? "bg-teal text-white shadow-xs"
              : "text-stone-600 hover:bg-white/60 hover:text-ink"
          }`}
        >
          <Eye size={15} />
          <span className="max-w-[130px] truncate">
            {selectedName ? `${selectedName} 상세` : "상세 분석"}
          </span>
        </button>
      </div>

      {loading ? (
        <span className="text-[11px] font-medium text-teal" role="status" aria-live="polite">
          공공데이터와 혼잡도 기준을 정리하고 있어요
        </span>
      ) : (
        <span className="hidden text-[11px] text-stone-500 sm:inline-block">
          {viewMode === "list"
            ? "카드를 눌러 상세 분석을 확인하세요"
            : "상단 순위 칩으로 후보를 바로 비교할 수 있어요"}
        </span>
      )}
    </div>
  );
}
