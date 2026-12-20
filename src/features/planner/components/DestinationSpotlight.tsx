import { ArrowRight, MapPin } from "@phosphor-icons/react";
import type { Navigate } from "../../../app/navigation";
import { useApp } from "../../../app/AppContext";
import { Button } from "../../../components/ui/Button";
import { SectionHeading } from "../../../components/ui/SectionHeading";
import type { RankedDestination } from "../../../lib/recommendationEngine";
import { DestinationFacts } from "../../recommendations/components/DestinationFacts";
import { DestinationMedia } from "../../recommendations/components/DestinationMedia";
import { RecommendationReason } from "../../recommendations/components/RecommendationReason";
import { ScoreBreakdown } from "../../recommendations/components/ScoreBreakdown";
import { AiJourneyBriefing } from "../../ai/components/AiJourneyBriefing";
import { AiOvertourismBanner } from "../../ai/components/AiOvertourismBanner";
import { CongestionForecast } from "../../recommendations/components/CongestionForecast";
import { DestinationRankNavigator } from "../../recommendations/components/DestinationRankNavigator";

export function DestinationSpotlight({
  destination,
  items,
  navigate,
  onSelect,
  onBackToList,
}: {
  destination: RankedDestination;
  items: RankedDestination[];
  navigate: Navigate;
  onSelect: (id: string) => void;
  onBackToList?: () => void;
}) {
  const { planner } = useApp();
  const rankIndex = items.findIndex((item) => item.id === destination.id);

  const isRecommended = rankIndex >= 0 && rankIndex < 5 && (destination.analysis.total ?? 0) >= 60;
  const rankLabel = isRecommended
    ? `추천 ${rankIndex + 1}순위`
    : `${rankIndex + 1}순위 (추천 보류)`;

  return (
    <section className="space-y-6">
      <div className="border border-line bg-white/52 p-6 shadow-[0_20px_60px_rgba(68,49,29,.07)] max-md:p-4">
        <DestinationRankNavigator
          items={items}
          selectedId={destination.id}
          onSelect={onSelect}
          onBackToList={onBackToList}
          className="mb-6"
        />

        <SectionHeading
          number={String(rankIndex + 1).padStart(2, "0")}
          title={rankLabel}
          description={`${destination.name}의 혼잡 분산도, 이동 거리, 인근 캠핑장 분석 결과`}
          tone={isRecommended ? "rust" : "teal"}
        />
        <div className="relative mt-4 h-[290px] overflow-hidden bg-ink max-lg:h-[250px] max-sm:h-[210px]">
          <DestinationMedia destination={destination} />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/10 to-transparent" />
          <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-5 text-cream">
            <div className="min-w-0">
              <h2 className="truncate font-display text-[clamp(26px,3vw,38px)] font-bold">{destination.name}</h2>
              <p className="mt-1 flex items-center gap-1 truncate text-[11px] text-cream/70">
                <MapPin />
                {destination.address || destination.region || "위치 정보 확인 중"}
              </p>
            </div>
            <div className="grid size-[74px] shrink-0 place-items-center rounded-full border border-gold/55 bg-ink/75 text-center backdrop-blur">
              <strong className="font-display text-2xl tabular-nums text-gold-light">{destination.analysis.total ?? "—"}</strong>
              <small className="-mt-4 text-[10px] text-cream/70">종합 점수</small>
            </div>
          </div>
        </div>
        <div className="mt-4">
          <DestinationFacts destination={destination} />
        </div>

        {/* 공공데이터 기반 정량적 대체 추천 근거 (항상 표시) */}
        <RecommendationReason
          destination={destination}
          planner={planner}
          rankIndex={rankIndex >= 0 ? rankIndex : 0}
        />

        {/* LLM 보조 서사 (응답이 있을 때만 표시) */}
        <div className="mt-4">
          <AiOvertourismBanner destination={destination} />
        </div>

        <div className="mt-4">
          <AiJourneyBriefing destination={destination} planner={planner} />
        </div>

        <div className="mt-4">
          <CongestionForecast destination={destination} dateString={planner.date} />
        </div>

        <div className="mt-4">
          <ScoreBreakdown destination={destination} />
        </div>

        <div className="mt-6">
          <Button
            className="w-full"
            variant="primary"
            onClick={() => navigate("/map")}
          >
            별지도로 경로 확인하기 <ArrowRight />
          </Button>
        </div>
      </div>

      {/* 모바일 하단 플로팅 단일 CTA */}
      <div className="pointer-events-none fixed bottom-[calc(66px+14px+env(safe-area-inset-bottom))] left-1/2 z-[60] w-max max-w-[calc(100vw-32px)] -translate-x-1/2 md:hidden">
        <button
          type="button"
          onClick={() => navigate("/map")}
          className="pointer-events-auto inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-rust px-5 py-2.5 text-[12px] font-bold text-white shadow-[0_8px_25px_rgba(185,95,49,0.45)] backdrop-blur-md transition-[transform,background-color] duration-150 hover:bg-[#a94f26] active:scale-95"
        >
          <span>별지도로 경로 확인</span>
          <ArrowRight weight="bold" size={14} />
        </button>
      </div>
    </section>
  );
}
