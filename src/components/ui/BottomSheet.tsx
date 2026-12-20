import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

export interface BottomSheetProps {
  children: ReactNode;
  snapPoints?: number[];
  defaultSnap?: number;
  onSnapChange?: (snapIndex: number) => void;
}

export function BottomSheet({
  children,
  snapPoints = [0.32, 0.65, 0.88],
  defaultSnap = 0,
  onSnapChange,
}: BottomSheetProps) {
  const [currentSnapIndex, setCurrentSnapIndex] = useState(defaultSnap);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [viewportHeight, setViewportHeight] = useState(() =>
    typeof window !== "undefined" ? window.innerHeight : 760
  );
  const startY = useRef(0);
  const currentY = useRef(0);

  useEffect(() => {
    const handleResize = () => setViewportHeight(window.innerHeight);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const maxSnap = snapPoints[snapPoints.length - 1] ?? 0.88;
  const maxHeightPx = Math.min(
    viewportHeight * maxSnap,
    Math.max(260, viewportHeight - 66 - 62 - 8)
  );
  const currentSnapFraction = snapPoints[currentSnapIndex] ?? 0.32;
  const visibleHeightPx = Math.min(maxHeightPx, viewportHeight * currentSnapFraction);
  const baseTranslateY = Math.max(0, maxHeightPx - visibleHeightPx);
  const translateY = Math.max(0, Math.min(maxHeightPx - 180, baseTranslateY + (isDragging ? dragOffset : 0)));

  const handleDragStart = (clientY: number) => {
    startY.current = clientY;
    currentY.current = clientY;
    setIsDragging(true);
    setDragOffset(0);
  };

  const handleTouchMove = useCallback(
    (e: TouchEvent | MouseEvent) => {
      if (!isDragging) return;
      const clientY = "touches" in e ? e.touches[0].clientY : e.clientY;
      currentY.current = clientY;
      setDragOffset(clientY - startY.current);
    },
    [isDragging]
  );

  const handleTouchEnd = useCallback(() => {
    if (!isDragging) return;
    setIsDragging(false);
    const deltaY = currentY.current - startY.current;
    setDragOffset(0);

    const threshold = 40;
    if (deltaY < -threshold) {
      const nextIndex = Math.min(snapPoints.length - 1, currentSnapIndex + 1);
      setCurrentSnapIndex(nextIndex);
      onSnapChange?.(nextIndex);
    } else if (deltaY > threshold) {
      const nextIndex = Math.max(0, currentSnapIndex - 1);
      setCurrentSnapIndex(nextIndex);
      onSnapChange?.(nextIndex);
    }
  }, [isDragging, currentSnapIndex, snapPoints.length, onSnapChange]);

  useEffect(() => {
    if (!isDragging) return;
    window.addEventListener("touchmove", handleTouchMove, { passive: true });
    window.addEventListener("touchend", handleTouchEnd);
    window.addEventListener("mousemove", handleTouchMove);
    window.addEventListener("mouseup", handleTouchEnd);
    return () => {
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleTouchEnd);
      window.removeEventListener("mousemove", handleTouchMove);
      window.removeEventListener("mouseup", handleTouchEnd);
    };
  }, [isDragging, handleTouchMove, handleTouchEnd]);

  const toggleSnap = () => {
    const nextIndex = currentSnapIndex === snapPoints.length - 1 ? 0 : currentSnapIndex + 1;
    setCurrentSnapIndex(nextIndex);
    onSnapChange?.(nextIndex);
  };

  return (
    <div
      role="region"
      aria-label="경로 상세 정보 시트"
      className="fixed inset-x-0 bottom-[calc(66px+env(safe-area-inset-bottom,0px))] z-50 flex flex-col rounded-t-[22px] border-t border-cream/20 bg-[#091927] text-cream shadow-[0_-15px_45px_rgba(0,0,0,0.65)] will-change-transform"
      style={{
        height: `${maxHeightPx}px`,
        transform: `translateY(${translateY}px)`,
        transition: isDragging ? "none" : "transform 280ms var(--ease-drawer, cubic-bezier(0.32, 0.72, 0, 1))",
      }}
    >
      <button
        type="button"
        className="flex w-full shrink-0 cursor-grab items-center justify-center py-3 select-none active:cursor-grabbing focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-gold"
        onTouchStart={(e) => handleDragStart(e.touches[0].clientY)}
        onMouseDown={(e) => handleDragStart(e.clientY)}
        onClick={toggleSnap}
        aria-label="바텀시트 높이 조절"
        aria-expanded={currentSnapIndex > 0}
      >
        <span className="h-1.5 w-12 rounded-full bg-cream/35 transition-colors hover:bg-cream/55" />
      </button>

      <div className="flex-1 overflow-y-auto px-5 pb-20">
        {children}
      </div>
    </div>
  );
}
