import { useEffect, useState } from "react";
import { ArrowRight, BookmarkSimple, FolderStar, ListChecks, ShareNetwork } from "@phosphor-icons/react";
import type { Navigate } from "../app/navigation";
import { useApp } from "../app/AppContext";
import { AppPage } from "../components/layout/AppPage";
import { Button } from "../components/ui/Button";
import { EmptyState } from "../components/ui/EmptyState";
import { PageHeading } from "../components/ui/PageHeading";
import type { SavedJourneyItem } from "../domain/types";
import { AiJourneyBriefing } from "../features/ai/components/AiJourneyBriefing";
import { buildTimelineStops, type CourseType } from "../features/journey/buildTimelineStops";
import { CourseSelector } from "../features/journey/components/CourseSelector";
import { JourneyBottomBar } from "../features/journey/components/JourneyBottomBar";
import { JourneyDetailSkeleton } from "../features/journey/components/JourneyDetailSkeleton";
import { JourneyFacts } from "../features/journey/components/JourneyFacts";
import { JourneyTimeline } from "../features/journey/components/JourneyTimeline";
import { NearbyPlaceList } from "../features/journey/components/NearbyPlaceList";
import { ObservationGuide } from "../features/journey/components/ObservationGuide";
import { SavedJourneyList } from "../features/journey/components/SavedJourneyList";
import { useShareJourney } from "../features/journey/useShareJourney";
import { formatDateInputKorean } from "../lib/currentContext";

export function TripsPage({ navigate }: { navigate: Navigate }) {
  const {
    planner,
    setPlanner,
    destination,
    route,
    recommendations: { status: recommendationStatus },
    journey: {
      selectedId,
      setSelectedId,
      savedJourneys,
      isSaved,
      toggleSave,
      removeSaved,
      restoreSaved,
    },
  } = useApp();

  const [activeTab, setActiveTab] = useState<"detail" | "vault">(() =>
    !destination && savedJourneys.length > 0 ? "vault" : "detail"
  );
  const [courseType, setCourseType] = useState<CourseType>("direct");
  const [lastRemoved, setLastRemoved] = useState<SavedJourneyItem | null>(null);

  useEffect(() => {
    if (!lastRemoved) return;
    const timer = window.setTimeout(() => setLastRemoved(null), 5000);
    return () => window.clearTimeout(timer);
  }, [lastRemoved]);

  const isCurrentSaved = isSaved(destination?.id);
  const sharing = useShareJourney(
    "별보러간다 여정",
    destination ? `${destination.name} 관측 여정` : "관측 여정"
  );

  const handleSelectFromVault = (destId: string) => {
    setSelectedId(destId);
    const targetSaved = savedJourneys.find((j) => j.destinationId === destId);
    if (targetSaved?.planner) {
      setPlanner((prev) => ({ ...prev, ...targetSaved.planner }));
    } else if (targetSaved) {
      setPlanner((prev) => ({
        ...prev,
        departure: targetSaved.departureName || prev.departure,
        date: targetSaved.date || prev.date,
        time: targetSaved.departureTime || prev.time,
      }));
    }
    setActiveTab("detail");
  };

  const handleRemoveWithUndo = (destinationId: string) => {
    const target = savedJourneys.find((item) => item.destinationId === destinationId);
    if (target) {
      setLastRemoved(target);
    }
    removeSaved(destinationId);
  };

  const handleUndoRemove = () => {
    if (!lastRemoved) return;
    restoreSaved(lastRemoved);
    setLastRemoved(null);
  };

  const timelineStops = buildTimelineStops({ destination, planner, route, courseType });

  const actions =
    activeTab === "detail" && destination ? (
      <div className="flex gap-2">
        <Button
          variant={isCurrentSaved ? "secondary" : "primary"}
          onClick={() => toggleSave(destination, planner)}
        >
          <BookmarkSimple weight={isCurrentSaved ? "fill" : "regular"} />
          {isCurrentSaved ? "보관함 저장됨" : "여정 저장"}
        </Button>
        <Button variant="ghost" onClick={() => void sharing.share()}>
          <ShareNetwork />
          {sharing.shared ? "복사됨" : "공유"}
        </Button>
      </div>
    ) : (
      <Button variant="secondary" onClick={() => navigate("/planner")}>
        새 관측지 탐색 <ArrowRight />
      </Button>
    );

  return (
    <AppPage path="/trips" navigate={navigate}>
      <main
        id="main-content"
        className="mx-auto w-[min(1160px,calc(100%-64px))] pt-8 pb-36 max-md:w-[calc(100%-32px)] max-md:pt-6 max-md:pb-60"
      >
        <div className="flex items-center justify-between border-b border-line pb-4 max-sm:flex-col max-sm:items-start max-sm:gap-4">
          <div className="flex items-center gap-2" role="tablist" aria-label="여정 화면 전환">
            <button
              role="tab"
              aria-selected={activeTab === "detail"}
              className={`flex items-center gap-2 rounded-lg px-4 py-2.5 text-[14px] font-bold transition-colors ${
                activeTab === "detail"
                  ? "bg-teal text-white shadow-sm"
                  : "bg-white/40 text-stone-600 hover:bg-white/80"
              }`}
              onClick={() => {
                if (!destination && savedJourneys.length > 0) {
                  handleSelectFromVault(savedJourneys[0].destinationId);
                } else {
                  setActiveTab("detail");
                }
              }}
              type="button"
            >
              <ListChecks size={18} />
              현재 여정 상세
            </button>
            <button
              role="tab"
              aria-selected={activeTab === "vault"}
              className={`flex items-center gap-2 rounded-lg px-4 py-2.5 text-[14px] font-bold transition-colors ${
                activeTab === "vault"
                  ? "bg-teal text-white shadow-sm"
                  : "bg-white/40 text-stone-600 hover:bg-white/80"
              }`}
              onClick={() => setActiveTab("vault")}
              type="button"
            >
              <FolderStar size={18} />
              여정 보관함
              <span
                className={`ml-1 rounded-full px-2 py-0.5 text-[11px] tabular-nums ${
                  activeTab === "vault" ? "bg-white/20 text-white" : "bg-teal/10 text-teal"
                }`}
              >
                {savedJourneys.length}
              </span>
            </button>
          </div>

          <div>{actions}</div>
        </div>

        {lastRemoved && (
          <div
            role="status"
            aria-live="polite"
            className="mt-4 flex items-center justify-between gap-3 rounded-lg border border-ink/15 bg-ink px-4 py-3 text-[12px] text-cream animate-fade-in"
          >
            <span className="truncate">
              <strong>{lastRemoved.destinationName}</strong> 여정을 삭제했습니다.
            </span>
            <button
              type="button"
              onClick={handleUndoRemove}
              className="shrink-0 font-bold text-gold-light underline underline-offset-2 hover:text-gold"
            >
              되돌리기
            </button>
          </div>
        )}

        {activeTab === "detail" && (
          <>
            {recommendationStatus === "loading" ? (
              <JourneyDetailSkeleton />
            ) : !destination ? (
              <div className="py-12">
                <EmptyState
                  title="선택된 여정이 없습니다"
                  description="추천 관측지를 선택하거나 보관함에 저장된 여정을 불러와 일정을 확인하세요."
                  action={
                    <div className="flex flex-wrap justify-center gap-3">
                      <Button onClick={() => navigate("/planner")}>
                        관측지 탐색 <ArrowRight />
                      </Button>
                      {savedJourneys.length > 0 && (
                        <Button variant="secondary" onClick={() => setActiveTab("vault")}>
                          보관함 열기 ({savedJourneys.length})
                        </Button>
                      )}
                    </div>
                  }
                />
              </div>
            ) : (
              <>
                <div className="mt-6">
                  <PageHeading
                    title={<>{destination.name} 관측 여정</>}
                    description={`${formatDateInputKorean(planner.date)} 일정 · ${planner.departure} 출발 이동 경로, 인근 캠핑장 및 연관 관광지`}
                  />
                </div>

                <AiJourneyBriefing destination={destination} planner={planner} />

                <CourseSelector
                  courseType={courseType}
                  onChange={setCourseType}
                  topRelated={destination.relatedPlaces?.[0]}
                  topCampground={destination.nearbyCampgrounds?.[0]}
                />

                <JourneyTimeline stops={timelineStops} />

                <JourneyFacts destination={destination} />

                <div className="mt-6 grid grid-cols-2 gap-5 max-md:grid-cols-1">
                  <NearbyPlaceList
                    title="인근 캠핑장 (20km)"
                    items={destination.nearbyCampgrounds}
                    empty="반경 내 등록된 캠핑장 정보가 없습니다."
                  />
                  <NearbyPlaceList
                    title="주변 연관 관광지"
                    items={destination.relatedPlaces}
                    empty="연관 관광지 정보가 없습니다."
                  />
                </div>

                <ObservationGuide destination={destination} planner={planner} route={route} />

                <JourneyBottomBar destination={destination} navigate={navigate} />
              </>
            )}
          </>
        )}

        {activeTab === "vault" && (
          <div className="mt-6">
            <SavedJourneyList
              items={savedJourneys}
              selectedId={selectedId}
              onSelect={handleSelectFromVault}
              onRemove={handleRemoveWithUndo}
              onExplore={() => navigate("/planner")}
            />
          </div>
        )}
      </main>
    </AppPage>
  );
}
