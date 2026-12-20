const guideItems = [
  { step: "01", label: "혼잡 분산 추천", copy: "과밀 명소 대신 한적한 관측지 우선 안내" },
  { step: "02", label: "안전 이동 경로", copy: "출발지 기준 거리와 예상 소요 시간 비교" },
  { step: "03", label: "체류 연계", copy: "인근 등록 야영장·캠핑장 함께 확인" },
];

export function HeroGuide() {
  return (
    <div className="mt-12 grid max-w-[690px] grid-cols-3 divide-x divide-cream/15 border-y border-cream/15 py-4 max-sm:grid-cols-1 max-sm:divide-x-0 max-sm:divide-y max-sm:py-0">
      {guideItems.map((item) => (
        <div className="px-5 first:pl-0 max-sm:px-0 max-sm:py-3" key={item.label}>
          <span className="block text-[10px] font-medium tabular-nums text-[#8ec0b2]">
            {item.step}
          </span>
          <span className="mt-1 block text-[13px] font-bold text-gold-light">
            {item.label}
          </span>
          <small className="mt-0.5 block text-[11px] leading-5 text-cream/65">
            {item.copy}
          </small>
        </div>
      ))}
    </div>
  );
}
