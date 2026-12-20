import { ArrowRight, Bell, Check, CheckCircle, Clock, PaperPlaneTilt } from "@phosphor-icons/react";
import { Button } from "../../../components/ui/Button";
import { SectionHeading } from "../../../components/ui/SectionHeading";
import type { Destination } from "../../../domain/types";
import { cn } from "../../../lib/cn";
import type { NotificationPermissionState } from "../notificationService";
import type { AlertTiming } from "../useAlertPreferences";

const timingOptions: Array<{ value: AlertTiming; label: string }> = [
  { value: "15", label: "15분 전" },
  { value: "30", label: "30분 전" },
  { value: "60", label: "1시간 전" },
];

export function AlertSettings({
  destination,
  enabled,
  setEnabled,
  timing,
  setTiming,
  permission,
  requestPermission,
  saved,
  testSent,
  save,
  triggerTestAlert,
  onExplore,
}: {
  destination: Destination | null;
  enabled: boolean;
  setEnabled: (value: boolean) => void | Promise<boolean | void>;
  timing: AlertTiming;
  setTiming: (value: AlertTiming) => void;
  permission: NotificationPermissionState;
  requestPermission: () => Promise<NotificationPermissionState>;
  saved?: boolean;
  testSent?: boolean;
  save?: () => Promise<void>;
  triggerTestAlert?: () => Promise<boolean>;
  onExplore?: () => void;
}) {
  const isGranted = permission === "granted";

  return (
    <section className="border border-line bg-white/48 p-7 shadow-[0_20px_60px_rgba(68,49,29,.06)] max-md:p-5">
      <SectionHeading
        number="01"
        title="출발 알림 설정"
        description={
          destination
            ? `${destination.name}의 혼잡도가 바뀔 때 기기 알림을 보냅니다.`
            : "관측지를 먼저 선택하면 알림을 설정할 수 있습니다."
        }
      />

      {!destination && onExplore && (
        <div className="mb-6 rounded-xl border border-line bg-paper/70 p-4">
          <strong className="block text-[13px] font-bold text-ink">
            선택된 관측지가 아직 없습니다
          </strong>
          <p className="mt-1 text-[12px] leading-5 text-stone-600">
            먼저 조건에 맞는 관측지를 고른 뒤 출발 전 알림을 설정하세요.
          </p>
          <Button className="mt-3 w-full sm:w-auto" variant="primary" onClick={onExplore}>
            관측지 찾으러 가기 <ArrowRight />
          </Button>
        </div>
      )}

      {!isGranted && (
        <div className="mb-6 rounded-xl border border-amber-300/80 bg-amber-50/80 p-4 text-ink shadow-sm">
          {permission === "denied" ? (
            <div className="text-[12px]">
              <strong className="block font-bold text-red-900">
                브라우저 알림 권한이 차단되어 있습니다
              </strong>
              <p className="mt-1 text-[11px] leading-5 text-red-800/90">
                출발 전 알림을 받으려면 브라우저 주소창 좌측의 사이트 설정에서 알림 권한을 <strong>허용</strong>으로 변경해 주세요.
              </p>
            </div>
          ) : permission === "unsupported" ? (
            <div className="text-[12px]">
              <strong className="block font-bold text-stone-900">
                브라우저 알림 미지원 환경
              </strong>
              <p className="mt-1 text-[11px] leading-5 text-stone-600">
                현재 사용 중인 브라우저에서는 웹 알림을 지원하지 않습니다.
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              <div className="text-[12px]">
                <strong className="block font-bold text-amber-950">
                  브라우저 알림 권한을 먼저 허용해 주세요
                </strong>
                <p className="mt-1 text-[11px] leading-5 text-amber-900/90">
                  출발 전 관측지 혼잡도 변동 알림을 기기로 받으려면 권한 허용이 필요합니다.
                </p>
              </div>
              <Button
                className="min-h-10 w-full border-amber-700/30 bg-amber-600 py-2 text-[12px] font-bold text-white shadow-sm hover:bg-amber-700"
                onClick={() => void requestPermission()}
                type="button"
              >
                <Bell size={16} weight="bold" /> 브라우저 알림 권한 허용하기
              </Button>
            </div>
          )}
        </div>
      )}

      {isGranted && (
        <div className="mb-6 flex items-center gap-2 rounded-lg border border-teal/20 bg-teal/5 px-3.5 py-2 text-[11px] font-medium text-teal">
          <CheckCircle size={16} weight="fill" />
          <span>브라우저 알림 권한이 허용되어 있습니다.</span>
        </div>
      )}

      <label className="flex min-h-[84px] cursor-pointer items-center justify-between gap-4 border-y border-line py-3">
        <span className="flex flex-col">
          <strong className="font-display text-[16px]">예상 혼잡도 변동 알림</strong>
          <small className="mt-1 text-[11px] leading-4 text-stone-500">
            출발 전 관측지 혼잡도가 크게 늘거나 줄어들 때 안내
          </small>
        </span>
        <input
          className="peer sr-only"
          type="checkbox"
          checked={enabled}
          onChange={(event) => void setEnabled(event.target.checked)}
          disabled={!destination}
        />
        <i className="relative h-6 w-[44px] shrink-0 rounded-full bg-stone-400 transition-colors after:absolute after:left-[3px] after:top-[3px] after:size-[18px] after:rounded-full after:bg-white after:transition-transform peer-checked:bg-teal peer-checked:after:translate-x-5 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-teal peer-disabled:opacity-45" />
      </label>

      <div className="mt-6">
        <div className="mb-3 flex items-center gap-2 text-[12px] font-bold">
          <Clock className="text-teal" /> 알림 발송 시점
        </div>
        <div className="grid grid-cols-3 gap-2">
          {timingOptions.map((option) => (
            <button
              className={cn(
                "min-h-11 border text-[11px] font-bold tabular-nums transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal",
                timing === option.value
                  ? "border-teal bg-teal text-white"
                  : "border-line bg-white/40 text-stone-600 hover:border-teal/45"
              )}
              aria-pressed={timing === option.value}
              key={option.value}
              onClick={() => setTiming(option.value)}
              type="button"
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {save && (
        <div className="mt-8 flex gap-3 border-t border-line pt-6 max-sm:flex-col">
          <Button
            className="min-h-11 flex-1"
            variant="primary"
            onClick={() => void save()}
            disabled={!destination}
          >
            {saved ? (
              <>
                <Check weight="bold" /> 알림 설정 저장됨
              </>
            ) : (
              <>알림 설정 저장</>
            )}
          </Button>

          {triggerTestAlert && (
            <Button
              className="min-h-11 border border-line bg-white/70 text-ink hover:bg-white"
              variant="secondary"
              onClick={() => void triggerTestAlert()}
              disabled={!destination}
            >
              {testSent ? (
                <>
                  <Check className="text-teal" weight="bold" /> 테스트 알림 발송됨
                </>
              ) : (
                <>
                  <PaperPlaneTilt weight="bold" /> 테스트 알림 발송
                </>
              )}
            </Button>
          )}
        </div>
      )}

      <p className="mt-5 text-[11px] leading-5 text-stone-500">
        설정은 변경 시 기기에 저장되며, 알림을 받으려면 브라우저 알림 권한 허용이 필요합니다.
      </p>
    </section>
  );
}
