import { useNavigate, useParams } from "react-router";
import { ANIMAL_JOB_APPEARANCE } from "@/entities/animal/model/jobAppearance";
import { useJourney } from "@/entities/journey/data/queries";
import type { BookDetailInfo } from "@/entities/book/model";
import { useGoBack } from "@/shared/lib/useGoBack";
import View from "./View";
import { useList } from "./useList";

// 장르를 바꾼 책은 여러 줄이라 합산
function findBook(records: BookDetailInfo[], bookId: string): BookDetailInfo | null {
  const rows = records.filter((b) => b.id === bookId);
  if (rows.length === 0) return null;

  return {
    ...rows[0],
    recordCount: rows.reduce((sum, b) => sum + (b.recordCount ?? 0), 0),
  };
}

export default function Screen() {
  const navigate = useNavigate();
  const { animalId = null, bookId = null } = useParams<{ animalId: string; bookId: string }>();
  const goBack = useGoBack(animalId ? `/collection/journeys/${animalId}` : "/collection");

  const { data: journey } = useJourney(animalId);
  const { items, isLoading, hasMore, loadMore } = useList(animalId, bookId);

  if (!journey) return null;

  const jobLabel = ANIMAL_JOB_APPEARANCE[journey.animalInfo.type][journey.favoriteGenre].name;
  const book = bookId ? findBook(journey.records, bookId) : null;

  return (
    <View
      journey={journey}
      jobLabel={jobLabel}
      book={book}
      onBack={goBack}
      items={items}
      isLoading={isLoading}
      hasMore={hasMore}
      loadMore={loadMore}
      onRecordClick={(item) => navigate(`/record/${item.id}`)}
    />
  );
}
