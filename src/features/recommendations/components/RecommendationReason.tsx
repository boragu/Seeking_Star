import { Info } from "@phosphor-icons/react";
import type { PlannerState } from "../../../domain/types";
import type { RankedDestination } from "../../../lib/recommendationEngine";
import { analyzeRecommendationReason } from "../../ai/aiStargazingService";

export function RecommendationReason({
  destination,
  planner,
  rankIndex = 0,
}: {
  destination: RankedDestination;
  planner: PlannerState;
  rankIndex?: number;
}) {
  const analysis = analyzeRecommendationReason(destination, planner, rankIndex);

  return (
    <div className="mt-4 border border-line bg-paper/60 p-4">
      <div className="flex items-center justify-between gap-2 border-b border-line/60 pb-2.5 max-sm:flex-wrap">
        <h3 className="font-display text-[14px] font-bold text-ink">
          {analysis.headline}
        </h3>
        <span className="shrink-0 text-[11px] text-stone-500">과밀 분산 추천 근거</span>
      </div>

      <p className="mt-2.5 text-[12px] leading-relaxed text-stone-600">
        {analysis.summary}
      </p>

      <ul className="mt-3.5 space-y-2">
        {analysis.reasons.map((reason, idx) => (
          <li
            key={idx}
            className="flex items-start gap-2.5 rounded border border-line/50 bg-white/50 p-2.5 text-[11px] leading-relaxed text-stone-700"
          >
            <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-teal" aria-hidden="true" />
            <div>
              <strong className="font-bold text-ink">{reason.title}</strong>
              <p className="mt-0.5 text-stone-600">{reason.description}</p>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-3 flex items-center gap-1.5 text-[10px] text-stone-500">
        <Info size={13} className="shrink-0 text-teal" />
        <span>과밀 명소의 진입 병목과 불법 주차를 피해 체류 가능한 대체 관측지를 고른 기준입니다.</span>
      </div>
    </div>
  );
}
