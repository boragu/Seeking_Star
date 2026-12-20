import { useState } from "react";
import type { Navigate } from "../app/navigation";
import { useApp } from "../app/AppContext";
import { AppPage } from "../components/layout/AppPage";
import { PageHeading } from "../components/ui/PageHeading";
import { DestinationSpotlight } from "../features/planner/components/DestinationSpotlight";
import { PlannerForm } from "../features/planner/components/PlannerForm";
import { PlannerViewModeTabs } from "../features/planner/components/PlannerViewModeTabs";
import { DestinationListView } from "../features/recommendations/components/DestinationListView";
import { DestinationListViewSkeleton } from "../features/recommendations/components/DestinationListViewSkeleton";
import { DestinationSpotlightSkeleton } from "../features/recommendations/components/DestinationSpotlightSkeleton";
import { RecommendationState } from "../features/recommendations/components/RecommendationState";
import { SourceNote } from "../features/recommendations/components/SourceNote";

interface PlannerPageProps {
  navigate: Navigate;
}

export function PlannerPage({ navigate }: PlannerPageProps) {
  const {
    planner,
    setPlanner,
    ranked,
    destination: selected,
    journey: { setSelectedId },
    recommendations: { status, error, data, reload },
    location: { feedback: locationFeedback, request: requestCurrentLocation },
  } = useApp();

  const [viewMode, setViewMode] = useState<"list" | "detail">("list");

  const handleSelectDestination = (id: string) => {
    setSelectedId(id);
    setViewMode("detail");
  };

  const handleReload = () => {
    void reload();
    setViewMode("list");
  };

  const renderRecommendationContent = () => {
    if (status === "idle") {
      return <RecommendationState status="idle" onRetry={handleReload} />;
    }
    if (status === "loading") {
      return (
        <div className="space-y-3">
          <PlannerViewModeTabs viewMode={viewMode} onChange={setViewMode} loading />
          {viewMode === "list" ? <DestinationListViewSkeleton /> : <DestinationSpotlightSkeleton />}
        </div>
      );
    }
    if (status === "error") {
      return (
        <RecommendationState
          status="error"
          errorCode={error?.code}
          message={error?.message}
          onRetry={handleReload}
        />
      );
    }
    if (ranked.length === 0 || !selected) {
      return (
        <RecommendationState
          status="empty"
          message="현재 조건에 부합하는 별 관측지를 찾지 못했습니다."
          onRetry={handleReload}
        />
      );
    }

    return (
      <div className="space-y-3">
        <PlannerViewModeTabs
          viewMode={viewMode}
          onChange={setViewMode}
          listCount={ranked.length}
          selectedName={selected.name}
        />
        {viewMode === "list" ? (
          <DestinationListView
            items={ranked}
            selectedId={selected?.id ?? null}
            onSelect={handleSelectDestination}
          />
        ) : (
          <DestinationSpotlight
            destination={selected}
            items={ranked}
            navigate={navigate}
            onSelect={setSelectedId}
            onBackToList={() => setViewMode("list")}
          />
        )}
      </div>
    );
  };

  return (
    <AppPage path="/planner" navigate={navigate}>
      <main
        id="main-content"
        className="mx-auto w-[min(1280px,calc(100%-64px))] py-8 max-md:w-[calc(100%-32px)] max-md:pt-6 max-md:pb-24"
      >
        <PageHeading
          title="별 관측지 탐색 및 추천"
          description="출발지와 일정을 입력하면 혼잡도, 이동 거리, 인근 캠핑장을 함께 비교해 드립니다."
        />
        <div className="grid grid-cols-[minmax(320px,.82fr)_minmax(560px,1.7fr)] gap-6 max-lg:grid-cols-[350px_1fr] max-md:grid-cols-1">
          <PlannerForm
            planner={planner}
            setPlanner={setPlanner}
            status={status}
            locationFeedback={locationFeedback}
            requestCurrentLocation={requestCurrentLocation}
            reload={handleReload}
          />
          {renderRecommendationContent()}
        </div>
        {data && <SourceNote sources={data.sources} generatedAt={data.generatedAt} />}
      </main>
    </AppPage>
  );
}
