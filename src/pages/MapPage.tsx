import { ArrowRight } from "@phosphor-icons/react";
import type { Navigate } from "../app/navigation";
import { useApp } from "../app/AppContext";
import { AppPage } from "../components/layout/AppPage";
import { BottomSheet } from "../components/ui/BottomSheet";
import { Button } from "../components/ui/Button";
import { EmptyState } from "../components/ui/EmptyState";
import { MapCanvas } from "../features/map/components/MapCanvas";
import { RoutePanel } from "../features/map/components/RoutePanel";

export function MapPage({ navigate }: { navigate: Navigate }) {
  const {
    planner,
    ranked,
    destination,
    route,
    location,
    journey: { setSelectedId },
  } = useApp();

  if (!destination) {
    return (
      <AppPage path="/map" navigate={navigate} tone="night">
        <EmptyState
          as="main"
          dark
          title="선택된 관측지가 없습니다"
          description="조건을 입력하고 추천 관측지를 선택하면 지도에서 위치와 이동 경로를 확인할 수 있습니다."
          action={
            <Button variant="night" onClick={() => navigate("/planner")}>
              관측지 탐색 <ArrowRight />
            </Button>
          }
        />
      </AppPage>
    );
  }

  return (
    <AppPage path="/map" navigate={navigate} tone="night" className="max-md:flex max-md:h-[100dvh] max-md:flex-col max-md:overflow-hidden max-md:pb-0">
      <main
        id="main-content"
        className="relative h-[calc(100vh-76px)] min-h-[610px] w-full overflow-hidden max-md:h-auto max-md:min-h-0 max-md:flex-1 md:grid md:grid-cols-[410px_1fr] max-lg:md:grid-cols-[365px_1fr]"
      >
        <div className="hidden h-full overflow-hidden md:block">
          <RoutePanel
            navigate={navigate}
            planner={planner}
            destination={destination}
            route={route}
            candidates={ranked}
            onSelectCandidate={setSelectedId}
            requestCurrentLocation={location.request}
            locationFeedback={location.feedback}
          />
        </div>

        <div className="size-full max-md:absolute max-md:inset-0 max-md:z-0">
          <MapCanvas destination={destination} planner={planner} route={route} />
        </div>

        <div className="md:hidden">
          <BottomSheet snapPoints={[0.36, 0.66, 0.88]}>
            <RoutePanel
              isMobileSheet
              navigate={navigate}
              planner={planner}
              destination={destination}
              route={route}
              candidates={ranked}
              onSelectCandidate={setSelectedId}
              requestCurrentLocation={location.request}
              locationFeedback={location.feedback}
            />
          </BottomSheet>
        </div>
      </main>
    </AppPage>
  );
}
