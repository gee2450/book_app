import { TopBar } from "@/shared";
import type { JourneyDetail } from "@/entities/journey/model/types";
import type { BookDetailInfo } from "@/entities/book/model";
import type { RecordListItemModel } from "@/entities/record/model/types";
import { RecordList as DateRecordList, RecordListItem as DateRecordListItem } from "@/screens/record/byDate/components";
import { RecordList as BookRecordList, RecordListItem as BookRecordListItem } from "@/screens/record/byBook/bookRecords/components";
import { CollectionFrame } from "../components";
import { JourneyHeader } from "./components";

type Props = {
  journey: JourneyDetail;
  jobLabel: string;
  book: BookDetailInfo | null;
  onBack: () => void;
  items: RecordListItemModel[];
  isLoading: boolean;
  hasMore: boolean;
  loadMore: () => void;
  onRecordClick: (item: RecordListItemModel) => void;
};

export default function View({
  journey,
  jobLabel,
  book,
  onBack,
  items,
  isLoading,
  hasMore,
  loadMore,
  onRecordClick,
}: Props) {
  const scrollKey = `journey-records:${journey.animalInfo.id}:${book?.id ?? "all"}`;

  return (
    <div className="flex flex-col h-full w-full min-h-0">
      <TopBar title={`${journey.animalInfo.name ?? "여우"}의 기록`} onBack={onBack} />
      <CollectionFrame>
        <JourneyHeader
          jobLabel={jobLabel}
          animalName={journey.animalInfo.name}
          startedAt={journey.startedAt}
          endedAt={journey.endedAt}
          totalRecordCnt={journey.totalRecordCnt}
          book={book}
        />

        <div className="-mx-5 flex-1 min-h-0 mb-5">
          {book ? (
            <div className="h-full pt-4">
              <BookRecordList<RecordListItemModel>
                items={items}
                isLoading={isLoading}
                hasMore={hasMore}
                loadMore={loadMore}
                emptyText="이 책 기록이 없어요"
                scrollKey={scrollKey}
                onItemClick={onRecordClick}
                getKey={(it) => it.id}
                renderItem={(it) => <BookRecordListItem item={it} />}
              />
            </div>
          ) : (
            <DateRecordList<RecordListItemModel>
              items={items}
              isLoading={isLoading}
              hasMore={hasMore}
              loadMore={loadMore}
              emptyText="이 여우가 먹은 기록이 없어요"
              scrollKey={scrollKey}
              onItemClick={onRecordClick}
              getKey={(it) => it.id}
              renderItem={(it) => <DateRecordListItem item={it} />}
            />
          )}
        </div>
      </CollectionFrame>
    </div>
  );
}
