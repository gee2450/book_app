import { useCallback, useMemo } from "react";
import type { RecordListItemModel } from "@/entities/record/model/types";
import { useRecordList } from "@/entities/record/data/queries";

const PAGE_SIZE = 8;

type Result = {
  items: RecordListItemModel[];
  isLoading: boolean;
  hasMore: boolean;
  loadMore: () => Promise<void>;
};

export function useList(animalId: string | null, bookId: string | null = null): Result {
  const query = useRecordList({
    animalId,
    bookId,
    limit: PAGE_SIZE,
    enabled: !!animalId,
  });

  const items = useMemo(() => {
    const all = (query.data?.pages ?? []).flatMap((p) => p.items);

    const map = new Map<string, RecordListItemModel>();
    for (const it of all) map.set(it.id, it);
    return Array.from(map.values());
  }, [query.data?.pages]);

  const loadMore = useCallback(async () => {
    if (!query.hasNextPage || query.isFetchingNextPage) return;
    await query.fetchNextPage();
  }, [query]);

  return {
    items,
    isLoading: query.isFetching,
    hasMore: query.hasNextPage ?? false,
    loadMore,
  };
}
