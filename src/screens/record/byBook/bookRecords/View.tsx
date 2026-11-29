import { genreLabel, type BookDetailInfo } from "@/entities/book/model";
import type { RecordListItemModel } from "@/entities/record/model/types";

import { RecordList, BookRecordCard } from "@/screens/components";
import { BookTitleWithGenre } from "./components";
import { useT } from "@/shared/i18n";

type Props = {
  book: BookDetailInfo;
  items: RecordListItemModel[];
  isLoading: boolean;
  hasMore: boolean;
  loadMore: () => Promise<void>;
  onRecordClick: (item: RecordListItemModel) => void;
};

export default function View({
  book,
  items,
  isLoading,
  hasMore,
  loadMore,
  onRecordClick,
}: Props) {
  const t = useT();
  const recorded = t.collection.totalRecorded(book.recordCount ?? items.length);
  const scrollKey = `book-records:${book.id}`;

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="shrink-0 px-5 pt-4">
        <BookTitleWithGenre title={book.title} genre={genreLabel(book.genre)} />

        <div className="mt-3 flex items-center justify-center gap-2 text-[16px] font-bold text-black/70">
          <span>{recorded.before.trim()}</span>
          <span className="text-[20px] font-extrabold">{recorded.count}</span>
          <span>{recorded.after.trim()}</span>
        </div>
      </div>

      <div className="flex-1 min-h-0 pt-4">
        <RecordList<RecordListItemModel>
          items={items}
          isLoading={isLoading}
          hasMore={hasMore}
          loadMore={loadMore}
          className="px-5"
          listClassName="gap-2"
          emptyText={t.record.bookRecordsEmpty}
          scrollKey={scrollKey}
          getKey={(it) => it.id}
          onItemClick={onRecordClick}
          renderItem={(it) => <BookRecordCard item={it} />}
        />
      </div>
    </div>
  );
}