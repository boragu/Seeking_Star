import { useState } from "react";
import { ArrowRight, CalendarBlank, Car, CaretDown, Clock, Crosshair, Info, MapPin, SealCheck, UsersThree, Wheelchair } from "@phosphor-icons/react";
import { Button } from "../../../components/ui/Button";
import { Field, FieldFrame } from "../../../components/ui/Field";
import { SectionHeading } from "../../../components/ui/SectionHeading";
import type { PlannerState } from "../../../domain/types";
import type { LocationFeedback } from "../../location/useDeviceLocation";
import { findHubCoordinates } from "../../../lib/currentContext";
import { cn } from "../../../lib/cn";

export function PlannerForm({
  planner,
  setPlanner,
  status,
  locationFeedback,
  requestCurrentLocation,
  reload,
}: {
  planner: PlannerState;
  setPlanner: React.Dispatch<React.SetStateAction<PlannerState>>;
  status: "idle" | "loading" | "success" | "error";
  locationFeedback: LocationFeedback;
  requestCurrentLocation: () => void;
  reload: () => void;
}) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const update = <K extends keyof PlannerState,>(key: K, value: PlannerState[K]) =>
    setPlanner((state) => ({ ...state, [key]: value }));
  const updateDeparture = (departure: string) => {
    const hub = findHubCoordinates(departure);
    setPlanner((state) => ({
      ...state,
      departure,
      latitude: hub ? hub.latitude : null,
      longitude: hub ? hub.longitude : null,
      locationAccuracy: null,
      locationSource: "manual",
    }));
  };
  const missingManualCoords =
    planner.locationSource === "manual" &&
    planner.departure.trim().length > 0 &&
    (planner.latitude === null || planner.longitude === null);
  const locationProblem = ["denied", "error", "unsupported"].includes(locationFeedback.status);

  const handleSubmit = () => {
    reload();
    setIsCollapsed(true);
  };

  return (
    <section className="sticky top-[96px] self-start border border-line bg-[rgba(255,253,247,.72)] p-6 shadow-[0_20px_60px_rgba(68,49,29,.07)] backdrop-blur-md max-md:static max-md:p-5">
      <div className="flex items-center justify-between">
        <SectionHeading number="01" title="조건 설정" description="출발지 및 일정 정보" />
        <button
          className="flex min-h-10 items-center gap-1 rounded px-2 text-[11px] font-bold text-teal transition-opacity hover:opacity-80 md:hidden"
          onClick={() => setIsCollapsed((prev) => !prev)}
          aria-expanded={!isCollapsed}
          aria-label={isCollapsed ? "조건 설정 펼치기" : "조건 설정 접기"}
          type="button"
        >
          <span>{isCollapsed ? "수정" : "접기"}</span>
          <CaretDown className={cn("transition-transform duration-200", isCollapsed ? "" : "rotate-180")} size={18} />
        </button>
      </div>

      {isCollapsed && (
        <button
          type="button"
          onClick={() => setIsCollapsed(false)}
          className="mt-2 flex w-full items-center justify-between gap-2 rounded-lg border border-line/70 bg-paper/70 px-3 py-2 text-left text-[11px] text-stone-700 md:hidden"
        >
          <span className="truncate tabular-nums">
            <strong className="font-bold text-ink">{planner.departure}</strong>
            {" · "}
            {planner.date || "오늘"} {planner.time}
            {" · "}
            {planner.people === "4" ? "4인 이상" : `${planner.people}명`}
          </span>
          <span className="shrink-0 font-bold text-teal">조건 변경</span>
        </button>
      )}

      <div className={cn("md:mt-4 md:block", isCollapsed ? "hidden" : "mt-4 block")}>
        <div className="space-y-4">
        <Field
          label="출발지"
          hint={
            missingManualCoords ? (
              <span className="flex items-center gap-1.5 text-rust">
                <Info /> 등록되지 않은 출발지입니다. 주요 도시/역(예: 서울역, 춘천, 원주)을 입력하거나 우측 GPS 버튼으로 현재 위치를 설정하세요.
              </span>
            ) : (
              <span className={cn("flex items-center gap-1.5", locationProblem ? "text-rust" : "text-teal")}>
                {locationFeedback.status === "success" ? <SealCheck weight="fill" /> : <Info />} {locationFeedback.message}
              </span>
            )
          }
        >
          <FieldFrame icon={<MapPin />} invalid={locationProblem}>
            <input
              className="w-full min-w-0 bg-transparent text-[13px] outline-none"
              value={planner.departure}
              onChange={(event) => updateDeparture(event.target.value)}
              aria-label="출발지"
              placeholder="예: 서울역, 춘천, 원주, 강남"
            />
            <button
              className="grid size-8 shrink-0 place-items-center text-teal disabled:opacity-45 hover:bg-teal/10 rounded transition"
              aria-label="현재 위치 사용"
              onClick={requestCurrentLocation}
              disabled={locationFeedback.status === "loading"}
              type="button"
              title="내 현재 GPS 위치로 설정"
            >
              <Crosshair className={locationFeedback.status === "loading" ? "animate-spin" : undefined} />
            </button>
          </FieldFrame>
        </Field>
        <div className="grid grid-cols-2 gap-3 max-sm:grid-cols-1">
          <Field label="날짜">
            <FieldFrame icon={<CalendarBlank />}>
              <input
                className="w-full bg-transparent text-[13px] outline-none"
                type="date"
                value={planner.date}
                onChange={(event) => update("date", event.target.value)}
              />
            </FieldFrame>
          </Field>
          <Field label="출발 시간">
            <FieldFrame icon={<Clock />}>
              <input
                className="w-full bg-transparent text-[13px] outline-none"
                type="time"
                value={planner.time}
                onChange={(event) => update("time", event.target.value)}
              />
            </FieldFrame>
          </Field>
        </div>
        <div className="grid grid-cols-2 gap-3 max-sm:grid-cols-1">
          <Field label="인원" hint={planner.people === "1" ? "솔로 안심 관측 가중치" : planner.people === "2" ? "커플/2인 맞춤 가중치" : "가족/단체 체류 인프라 우선"}>
            <FieldFrame icon={<UsersThree />}>
              <select
                className="w-full min-w-0 appearance-none truncate bg-transparent pr-1 text-[13px] outline-none"
                value={planner.people}
                onChange={(event) => update("people", event.target.value as PlannerState["people"])}
              >
                <option value="1">1명 (나홀로)</option>
                <option value="2">2명 (커플/친구)</option>
                <option value="3">3명 (가족)</option>
                <option value="4">4명 이상</option>
              </select>
              <CaretDown />
            </FieldFrame>
          </Field>
          <Field label="이동 수단" hint={planner.transport === "rental" ? "렌터카 주행 및 도로편의 우선" : "자가용 고지대 진입 가이드"}>
            <FieldFrame icon={<Car />}>
              <select
                className="w-full min-w-0 appearance-none truncate bg-transparent pr-1 text-[13px] outline-none"
                value={planner.transport}
                onChange={(event) => update("transport", event.target.value as PlannerState["transport"])}
              >
                <option value="car">자가용</option>
                <option value="rental">렌터카</option>
              </select>
              <CaretDown />
            </FieldFrame>
          </Field>
        </div>
        <label className="flex min-h-11 cursor-pointer items-center gap-3 border-y border-line py-2 text-[11px] text-stone-600">
          <input
            className="size-4 accent-teal"
            type="checkbox"
            checked={planner.accessibility}
            onChange={(event) => update("accessibility", event.target.checked)}
          />
          <Wheelchair size={18} className="text-teal" />
          <span>무장애 편의시설이 있는 곳 우선 안내</span>
        </label>
        <Button className="w-full" variant="primary" onClick={handleSubmit} disabled={status === "loading"}>
          추천 장소 조회 <ArrowRight />
        </Button>
      </div>
      </div>
    </section>
  );
}
