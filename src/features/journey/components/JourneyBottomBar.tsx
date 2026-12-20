import { ArrowLeft, ArrowRight, MapPin } from "@phosphor-icons/react";
import type { Navigate } from "../../../app/navigation";
import { Button } from "../../../components/ui/Button";
import type { Destination } from "../../../domain/types";

export function JourneyBottomBar({
  destination,
  navigate,
}: {
  destination: Destination;
  navigate: Navigate;
}) {
  return (
    <div className="fixed inset-x-0 bottom-[calc(64px+env(safe-area-inset-bottom))] z-40 border-t border-cream/15 bg-[#06121ef5] text-cream shadow-[0_-12px_36px_rgba(0,0,0,0.4)] backdrop-blur-xl md:bottom-0">
      <div className="mx-auto flex w-[min(1160px,calc(100%-64px))] flex-col gap-3 py-3 max-md:w-[calc(100%-32px)] md:flex-row md:items-center md:justify-between md:py-4">
        <div className="min-w-0">
          <h2 className="truncate font-display text-lg font-bold text-cream md:text-xl">
            {destination.name}
          </h2>
          <p className="mt-0.5 flex items-center gap-1 truncate text-[11px] text-cream/70 md:text-[12px]">
            <MapPin size={13} className="shrink-0 text-gold" />
            <span>{destination.address || destination.region || "주소 정보 확인 중"}</span>
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-2 max-md:w-full md:gap-3">
          <Button
            variant="ghost"
            className="min-h-10 flex-1 border-cream/30 bg-white/5 px-3.5 text-[12px] text-cream hover:border-cream/50 hover:bg-white/10 md:min-h-11 md:flex-initial md:text-[13px]"
            onClick={() => navigate("/map")}
          >
            <ArrowLeft size={15} weight="bold" />
            지도 경로 보기
          </Button>
          <Button
            variant="primary"
            className="min-h-10 flex-1 px-4 text-[12px] md:min-h-11 md:flex-initial md:text-[13px]"
            onClick={() => navigate("/alerts")}
          >
            출발 알림 설정
            <ArrowRight size={15} weight="bold" />
          </Button>
        </div>
      </div>
    </div>
  );
}
