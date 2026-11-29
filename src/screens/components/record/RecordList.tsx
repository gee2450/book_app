import { useCallback, useEffect, useLayoutEffect, useRef } from "react";
import { useScrollStore } from "@/shared/model/useScrollStore";
import { useT } from "@/shared/i18n";

type Props<T> = {
  items: T[];
  isLoading: boolean;
  hasMore: boolean;
  loadMore: () => void;

  getKey: (item: T) => string;
  renderItem: (item: T) => React.ReactNode;
  onItemClick?: (item: T) => void;

  emptyText?: string;
  /** 다시 들어왔을 때 스크롤 위치를 복원할 키 */
  scrollKey?: string;

  /** 스크롤 영역 (여백 등) */
  className?: string;
  /** 아이템 목록 (간격, 최대 너비 등) */
  listClassName?: string;
};

/** 무한 스크롤 + 스크롤 위치 복원 기록 목록 */
export default function RecordList<T>({
  items,
  isLoading,
  hasMore,
  loadMore,
  getKey,
  renderItem,
  onItemClick,
  emptyText: emptyTextProp,
  scrollKey,
  className,
  listClassName,
}: Props<T>) {
  const t = useT();
  const emptyText = emptyTextProp ?? t.record.listEmpty;
  const containerRef = useRef<HTMLDivElement | null>(null);
  const sentinelRef = useRef<HTMLDivElement | null>(null);
  const restoredRef = useRef(false);

  const setPosition = useScrollStore((s) => s.setPosition);
  const getPosition = useScrollStore((s) => s.getPosition);
  const markForRestore = useScrollStore((s) => s.markForRestore);
  const consumeRestoreFlag = useScrollStore((s) => s.consumeRestoreFlag);

  const isInitialLoading = isLoading && items.length === 0;
  const isLoadingMore = isLoading && items.length > 0;
  const showEmpty = !isLoading && items.length === 0;

  const saveScroll = useCallback(() => {
    if (!scrollKey || !containerRef.current) return;
    setPosition(scrollKey, containerRef.current.scrollTop);
  }, [scrollKey, setPosition]);

  useEffect(() => {
    if (!scrollKey) return;

    const el = containerRef.current;
    if (!el) return;

    el.addEventListener("scroll", saveScroll, { passive: true });

    return () => {
      saveScroll();
      el.removeEventListener("scroll", saveScroll);
    };
  }, [scrollKey, saveScroll]);

  useLayoutEffect(() => {
    if (!scrollKey) return;
    if (restoredRef.current) return;
    if (items.length === 0) return;

    const shouldRestore = consumeRestoreFlag(scrollKey);
    if (!shouldRestore) {
      restoredRef.current = true;
      return;
    }

    const targetTop = getPosition(scrollKey);
    let tries = 0;
    const maxTries = 12;

    const restore = () => {
      const node = containerRef.current;
      if (!node) return;

      node.scrollTop = targetTop;
      tries += 1;

      const applied = Math.abs(node.scrollTop - targetTop) < 2;
      const enoughHeight = node.scrollHeight - node.clientHeight >= targetTop;

      if (applied || enoughHeight || tries >= maxTries) {
        restoredRef.current = true;
        return;
      }

      requestAnimationFrame(restore);
    };

    requestAnimationFrame(restore);
  }, [items.length, scrollKey, getPosition, consumeRestoreFlag]);

  useEffect(() => {
    if (!hasMore) return;

    const target = sentinelRef.current;
    const root = containerRef.current;
    if (!target || !root) return;

    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        if (isLoadingMore) return;
        loadMore();
      },
      { root, rootMargin: "300px 0px", threshold: 0 }
    );

    io.observe(target);
    return () => io.disconnect();
  }, [hasMore, loadMore, isLoadingMore]);

  return (
    <div
      ref={containerRef}
      className={["h-full min-h-0 w-full overflow-y-auto", className].filter(Boolean).join(" ")}
    >
      <div className={["flex flex-col pb-6", listClassName].filter(Boolean).join(" ")}>
        {isInitialLoading && <div className="py-10 text-center text-black/50">{t.common.loadingShort}</div>}
        {showEmpty && <div className="py-10 text-center text-black/50">{emptyText}</div>}

        {items.map((it) => (
          <div
            key={getKey(it)}
            onClick={() => {
              saveScroll();
              if (scrollKey) markForRestore(scrollKey);
              onItemClick?.(it);
            }}
          >
            {renderItem(it)}
          </div>
        ))}

        {hasMore && (
          <div ref={sentinelRef} className="py-6 text-center text-black/40">
            {isLoadingMore ? t.common.loadingMore : " "}
          </div>
        )}
      </div>
    </div>
  );
}
