import { Button } from "../../../components/ui/Button";

export function RecommendationState({
  status,
  errorCode,
  message,
  onRetry,
}: {
  status: "idle" | "loading" | "error" | "empty";
  errorCode?: string;
  message?: string;
  onRetry: () => void;
}) {
  const servicePreparing = errorCode === "SERVICE_KEY_REQUIRED";
  const title =
    status === "idle"
      ? "조건을 입력해 관측지를 찾아보세요"
      : status === "loading"
      ? "별 관측지 데이터를 불러오고 있어요"
      : servicePreparing
      ? "공공데이터 연계 준비 중"
      : status === "empty"
      ? "조건에 맞는 장소가 없어요"
      : "추천 데이터를 불러오지 못했어요";

  const description =
    status === "idle"
      ? "출발지와 일정을 확인한 뒤 아래 버튼을 누르면 혼잡도와 관측 여건 기준으로 후보를 정리해 드립니다."
      : status === "loading"
      ? "한국관광공사 TourAPI와 혼잡도 데이터를 확인하고 있습니다."
      : servicePreparing
      ? "공공데이터 인증키 설정을 확인한 뒤 다시 시도해 주세요."
      : message ?? "잠시 후 다시 시도해 주세요.";

  return (
    <section className="grid min-h-[520px] place-items-center border border-line bg-white/48 p-8 text-center shadow-[0_20px_60px_rgba(68,49,29,.06)]">
      <div className="max-w-sm">
        <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-ink">{title}</h2>
        <p className="mt-2.5 text-[12px] leading-6 text-stone-500">{description}</p>
        {status === "idle" && (
          <Button className="mt-6" variant="primary" onClick={onRetry}>
            추천 장소 조회
          </Button>
        )}
        {(status === "error" || status === "empty") && (
          <Button className="mt-6" variant="secondary" onClick={onRetry}>
            다시 시도
          </Button>
        )}
      </div>
    </section>
  );
}
