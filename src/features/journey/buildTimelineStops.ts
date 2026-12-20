import type { Destination, PlannerState, RouteEstimate } from "../../domain/types";
import { addMinutesToTime } from "../../lib/currentContext";
import type { TimelineStop } from "./components/JourneyTimeline";

export type CourseType = "direct" | "sightseeing" | "camping";

export function buildTimelineStops({
  destination,
  planner,
  route,
  courseType,
}: {
  destination: Destination | null;
  planner: PlannerState;
  route: RouteEstimate | null;
  courseType: CourseType;
}): TimelineStop[] {
  if (!destination) return [];

  const topRelated = destination.relatedPlaces?.[0];
  const topCampground = destination.nearbyCampgrounds?.[0];
  const totalDuration = route ? route.durationMinutes : 60;

  const baseStops: TimelineStop[] = [
    {
      time: planner.time,
      title: `${planner.departure} 출발`,
      detail: planner.locationSource === "device" ? "현재 위치에서 출발" : "설정된 출발지에서 출발",
      tag: "출발",
    },
  ];

  if (courseType === "sightseeing" && topRelated) {
    const midpointTime = addMinutesToTime(planner.time, Math.max(30, Math.round(totalDuration * 0.6)));
    baseStops.push({
      time: midpointTime,
      title: topRelated.name,
      detail: topRelated.category ? `${topRelated.category} · 주간 연계 방문` : "주변 연계 관광지 경유",
      tag: "경유지",
    });
    const arrivalTime = addMinutesToTime(midpointTime, Math.max(25, Math.round(totalDuration * 0.5)));
    baseStops.push({
      time: arrivalTime,
      title: destination.name,
      detail: "밤하늘 별빛 및 천체 관측",
      tag: "관측지",
      isHighlight: true,
    });
    return baseStops;
  }

  if (courseType === "camping" && topCampground) {
    const arrivalTime = route ? addMinutesToTime(planner.time, route.durationMinutes) : "21:30";
    baseStops.push({
      time: arrivalTime,
      title: destination.name,
      detail: "밤하늘 별빛 및 천체 관측",
      tag: "관측지",
      isHighlight: true,
    });
    const campTime = addMinutesToTime(arrivalTime, 120);
    baseStops.push({
      time: campTime,
      title: topCampground.name,
      detail: `반경 ${topCampground.distanceKm?.toFixed(1) ?? "5"}km 등록 야영장 체류`,
      tag: "숙박·체류",
    });
    return baseStops;
  }

  baseStops.push({
    time: route ? addMinutesToTime(planner.time, route.durationMinutes) : "도착 예정",
    title: destination.name,
    detail: route
      ? `예상 소요 ${route.duration} (${route.distance})`
      : "출발 위치를 설정하면 도착 예정 시간을 확인할 수 있습니다.",
    tag: "목적지",
    isHighlight: true,
  });
  return baseStops;
}
