import { ArrowRight, Car, MapPin, Tent, TrendDown, Wheelchair } from "@phosphor-icons/react";
import type { RankedDestination } from "../../../lib/recommendationEngine";
import { cn } from "../../../lib/cn";

export function DestinationCard({
  destination,
  rank,
  isSelected,
  onSelect,
}: {
  destination: RankedDestination;
  rank: number;
  isSelected?: boolean;
  onSelect: (id: string) => void;
}) {
  const isTopRank = rank <= 3;
  const isRecommended = (destination.analysis.total ?? 0) >= 60;
  const calmScore = destination.calm ?? (destination.concentrationRate !== null ? Math.round(100 - destination.concentrationRate) : null);
  const campCount = destination.nearbyCampgrounds?.length ?? 0;
  const travelMins = destination.travelMinutesEstimate;

  return (
    <button
      type="button"
      onClick={() => onSelect(destination.id)}
      aria-pressed={isSelected}
      className={cn(
        "group relative flex w-full flex-col justify-between rounded-xl border p-4 text-left transition-[transform,border-color,background-color,box-shadow] duration-150 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal cursor-pointer bg-white/60 hover:bg-white hover:shadow-md",
        isSelected
          ? "border-teal ring-2 ring-teal/30 bg-teal/[0.03]"
          : "border-line/70 hover:border-teal/50"
      )}
    >
      <div className="w-full">
        <div className="flex items-center justify-between gap-2 border-b border-line/40 pb-2.5">
          <div className="flex items-center gap-1.5">
            <span
              className={cn(
                "grid size-6 place-items-center rounded-full font-display text-[11px] font-bold tabular-nums",
                isTopRank
                  ? "bg-rust text-white shadow-xs"
                  : isRecommended
                  ? "bg-teal text-white"
                  : "bg-stone-200 text-stone-600"
              )}
            >
              {rank}
            </span>
            <span
              className={cn(
                "text-[11px] font-bold tabular-nums",
                isTopRank ? "text-rust" : isRecommended ? "text-teal" : "text-stone-500"
              )}
            >
              {isRecommended ? `추천 ${rank}순위` : `${rank}순위 (보류)`}
            </span>
          </div>

          <div className="flex items-center gap-1">
            <span className="text-[10px] font-medium text-stone-500">종합</span>
            <strong
              className={cn(
                "font-display text-[17px] font-bold leading-none tabular-nums",
                isRecommended ? "text-rust" : "text-stone-400"
              )}
            >
              {destination.analysis.total ?? "—"}
            </strong>
            <span className="text-[10px] text-stone-400">점</span>
          </div>
        </div>

        <div className="mt-3">
          <h3 className="truncate font-display text-[17px] font-bold text-ink transition-colors group-hover:text-teal">
            {destination.name}
          </h3>
          <p className="mt-1 flex items-center gap-1 truncate text-[11px] text-stone-500">
            <MapPin size={13} className="shrink-0 text-stone-400" />
            <span className="truncate">{destination.address || destination.region || "위치 정보"}</span>
          </p>
        </div>

        <div className="mt-3.5 grid grid-cols-2 gap-1.5 text-[11px]">
          <div className="flex items-center gap-1 rounded bg-paper/80 px-2 py-1 text-stone-700">
            <TrendDown size={14} className="shrink-0 text-teal" />
            <span className="text-[10px] text-stone-500">한적도</span>
            <strong className="ml-auto font-bold tabular-nums text-ink">
              {calmScore !== null ? `${calmScore}점` : "—"}
            </strong>
          </div>
          <div className="flex items-center gap-1 rounded bg-paper/80 px-2 py-1 text-stone-700">
            <Car size={14} className="shrink-0 text-amber-700" />
            <span className="text-[10px] text-stone-500">소요</span>
            <strong className="ml-auto font-bold tabular-nums text-ink">{travelMins ? `${travelMins}분` : "—"}</strong>
          </div>
        </div>

        <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
          {campCount > 0 && (
            <span className="inline-flex items-center gap-1 rounded bg-teal/10 px-1.5 py-0.5 text-[10px] font-medium tabular-nums text-teal">
              <Tent size={12} />
              인근 캠핑장 {campCount}곳
            </span>
          )}
          {destination.accessible && (
            <span className="inline-flex items-center gap-1 rounded bg-amber-100/70 px-1.5 py-0.5 text-[10px] font-medium text-amber-900">
              <Wheelchair size={12} />
              무장애 편의
            </span>
          )}
        </div>
      </div>

      <div className="mt-4 flex w-full items-center justify-between border-t border-line/40 pt-2.5 text-[11px] font-bold text-teal transition-colors group-hover:text-rust">
        <span>상세 분석 및 코스 보기</span>
        <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" />
      </div>
    </button>
  );
}
