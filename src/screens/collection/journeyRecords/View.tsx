import { TopBar } from "@/shared";
import type { JourneyDetail } from "@/entities/journey/model/types";
import type { BookDetailInfo } from "@/entities/book/model";
import type { RecordListItemModel } from "@/entities/record/model/types";
import { RecordList, RecordCard, BookRecordCard } from "@/screens/components";
import { CollectionFrame } from "../components";
import { JourneyHeader } from "./components";
import { useT } from "@/shared/i18n";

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
  const t = useT();
  const scrollKey = `journey-records:${journey.animalInfo.id}:${book?.id ?? "all"}`;

  return (
    <div className="flex flex-col h-full w-full min-h-0">
      <TopBar title={t.collection.recordsTitle(journey.animalInfo.name ?? t.common.defaultFoxName)} onBack={onBack} />
      <CollectionFrame>
        <JourneyHeader
          jobLabel={jobLabel}
          animalName={journey.animalInfo.name}
          startedAt={journey.startedAt}
          endedAt={journey.endedAt}
          totalRecordCnt={journey.totalRecordCnt}
          book={book}
        />

        <div className="flex-1 min-h-0 mb-5">
          <RecordList<RecordListItemModel>
            items={items}
            isLoading={isLoading}
            hasMore={hasMore}
            loadMore={loadMore}
            className="pt-4"
            listClassName={book ? "gap-2" : "gap-3"}
            emptyText={book ? t.collection.bookRecordsEmpty : t.collection.foxRecordsEmpty}
            scrollKey={scrollKey}
            onItemClick={onRecordClick}
            getKey={(it) => it.id}
            renderItem={(it) => (book ? <BookRecordCard item={it} /> : <RecordCard item={it} />)}
          />
        </div>
      </CollectionFrame>
    </div>
  );
}
