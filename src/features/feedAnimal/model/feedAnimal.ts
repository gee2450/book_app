import { GENRE } from "@/entities/book/model/types";
import { db, type CurrentAnimalRow } from "@/shared/infra/db/appDb";
import type { CurrentAnimal } from "@/entities/animal/model/types";
import { nowIso } from "@/shared/lib/appDate";
import { isSameLocalDay } from "@/shared/lib/date";
import { uuid } from "@/shared/lib/uuid";

import {
  getCurrentAnimalRow,
  getCurrentAnimalInfo,
  getBookOrThrow,
  buildRecordRow,
  updateBookGenreRecordCount,
  calcFavoriteGenre,
} from "./feedAnimal.helpers";
import type { FeedAnimalInput, FeedAnimalResult } from "./feedAnimal.types";
import { calcNextGrowthState, calcNextStreakStartedAt } from "./feedAnimal.rules";
import { checkIsCompleted } from "@/entities/animal/model/growth";

function toCurrentAnimal(
  row: CurrentAnimalRow,
  animal: { type: CurrentAnimal["type"]; name: string },
): CurrentAnimal {
  return {
    ...row,
    id: row.animalId,
    isCompleted: checkIsCompleted(row.feedCnt, row.stage),
    type: animal.type,
    name: animal.name,
  };
}

/**
 * 먹이주기 = (필요하면 새 책 생성) + 기록 추가 + 성장 상태 갱신.
 * 모두 하나의 트랜잭션이라 중간에 실패하면 새 책도 함께 롤백된다.
 */
export async function feedAnimal(
  input: FeedAnimalInput
): Promise<FeedAnimalResult> {
  const now = nowIso();

  return db.transaction(
    "rw",
    [db.current_animal, db.animals, db.books, db.records, db.book_genre_record_cnt],
    async () => {
      const current = await getCurrentAnimalRow();
      const animal = await getCurrentAnimalInfo(current.animalId);
      const recordDate = input.recordedAt ?? now;

      let bookId: string;
      if (input.newBook) {
        bookId = uuid();
        await db.books.add({ ...input.newBook, id: bookId, updatedAt: recordDate });
      } else {
        bookId = input.bookId;
      }

      const book = await getBookOrThrow(bookId);
      const genreSnapshot = book.genre;

      await db.records.add(
        buildRecordRow({
          recordId: uuid(),
          current,
          bookId,
          genreSnapshot,
          recordDate,
          emotionId: input.emotionId,
          memo: input.memo,
        })
      );

      await db.books.update(bookId, { updatedAt: recordDate });

      await updateBookGenreRecordCount({
        animalId: current.animalId,
        bookId,
        genre: genreSnapshot,
      });

      // 하루에 여러 번 기록해도 먹이 횟수는 하루 1회만 증가 (로컬 날짜 기준)
      const alreadyFedToday = isSameLocalDay(current.lastFeedAt, recordDate);
      const prevFeedCnt = current.feedCnt ?? 0;
      const nextFeedCnt = alreadyFedToday ? prevFeedCnt : prevFeedCnt + 1;

      const { nextStage, shouldSetFavoriteGenre } =
        calcNextGrowthState(current, nextFeedCnt);

      let nextFavoriteGenre = current.favoriteGenre;
      if (shouldSetFavoriteGenre) {
        nextFavoriteGenre = (await calcFavoriteGenre(current.animalId)) ?? GENRE.Unknown;
      }

      const nextCurrentRow: CurrentAnimalRow = {
        id: "current",
        animalId: current.animalId,
        feedCnt: nextFeedCnt,
        stage: nextStage,
        startedAt: current.startedAt,
        streakStartedAt: calcNextStreakStartedAt(current, recordDate),
        lastFeedAt: recordDate,
        favoriteGenre: nextFavoriteGenre ?? null,
      };

      await db.current_animal.put(nextCurrentRow);

      return {
        currentAnimal: toCurrentAnimal(nextCurrentRow, animal),
        prevAnimal: toCurrentAnimal(current, animal),
        bookId,
      };
    }
  );
}
