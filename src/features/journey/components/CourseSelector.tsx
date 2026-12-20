import { MapTrifold } from "@phosphor-icons/react";
import type { NearbyPlace } from "../../../domain/types";
import type { CourseType } from "../buildTimelineStops";

export function CourseSelector({
  courseType,
  onChange,
  topRelated,
  topCampground,
}: {
  courseType: CourseType;
  onChange: (value: CourseType) => void;
  topRelated?: NearbyPlace;
  topCampground?: NearbyPlace;
}) {
  return (
    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-line bg-white/40 p-3">
      <div className="flex items-center gap-1.5 text-[12px] font-bold text-stone-700">
        <MapTrifold size={16} className="text-teal" />
        <span>여정 코스</span>
      </div>
      <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="여정 코스 선택">
        <button
          type="button"
          aria-pressed={courseType === "direct"}
          onClick={() => onChange("direct")}
          className={`rounded px-3 py-1.5 text-[11px] font-bold transition-colors ${
            courseType === "direct"
              ? "bg-teal text-white shadow-xs"
              : "bg-white/60 text-stone-600 hover:bg-white"
          }`}
        >
          직행 관측 코스
        </button>
        {topRelated && (
          <button
            type="button"
            aria-pressed={courseType === "sightseeing"}
            onClick={() => onChange("sightseeing")}
            className={`max-w-[220px] truncate rounded px-3 py-1.5 text-[11px] font-bold transition-colors ${
              courseType === "sightseeing"
                ? "bg-teal text-white shadow-xs"
                : "bg-white/60 text-stone-600 hover:bg-white"
            }`}
            title={`연계 관광지 경유 (${topRelated.name})`}
          >
            연계 경유 · {topRelated.name}
          </button>
        )}
        {topCampground && (
          <button
            type="button"
            aria-pressed={courseType === "camping"}
            onClick={() => onChange("camping")}
            className={`max-w-[220px] truncate rounded px-3 py-1.5 text-[11px] font-bold transition-colors ${
              courseType === "camping"
                ? "bg-teal text-white shadow-xs"
                : "bg-white/60 text-stone-600 hover:bg-white"
            }`}
            title={`야영장 1박 체류 (${topCampground.name})`}
          >
            1박 체류 · {topCampground.name}
          </button>
        )}
      </div>
    </div>
  );
}
