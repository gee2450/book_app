import { GENRE, type Genre } from "@/entities/book/model/types";
import type { EmotionId } from "@/entities/emotion/model/types";
import { db } from "@/shared/infra/db/appDb";
import { getAppNow, moveAppDateToNextDay } from "@/shared/lib/appDate";
import { isSameLocalDay } from "@/shared/lib/date";

import { feedAnimal } from "@/features/feedAnimal/model/feedAnimal";
import type { FeedAnimalResult } from "@/features/feedAnimal/model/feedAnimal.types";

/** 무한 루프 방지용 (전체 성장 기준 50회보다 넉넉하게) */
const MAX_FEEDS = 100;

const TEST_GENRES = Object.values(GENRE).filter((g) => g !== GENRE.Unknown);

function pick<T>(items: readonly T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

/**
 * DEV 전용: 다음 단계(또는 엔딩)까지 실제 먹이주기를 반복한다.
 * - 먹이는 하루 1회만 카운트되므로, 오늘 이미 먹였다면 테스트 날짜를 하루 넘긴 뒤 먹인다.
 * - 매번 진짜 기록(records)을 만들고, 기존 책 중 하나를 골라 쓴다. 책이 없으면 테스트 책을 만든다.
 *
 * @returns 처음 상태(prevAnimal)와 마지막 상태(currentAnimal), 먹인 횟수
 */
export async function devFeedUntilNextStage(): Promise<
  (Pick<FeedAnimalResult, "prevAnimal" | "currentAnimal"> & { feedCount: number }) | null
  > {
  let first: FeedAnimalResult | null = null;
  let last: FeedAnimalResult | null = null;
  let feedCount = 0;

  for (let i = 0; i < MAX_FEEDS; i++) {
    const current = await db.current_animal.get("current");
    if (!current) return null;

    if (isSameLocalDay(current.lastFeedAt, getAppNow())) {
      moveAppDateToNextDay();
    }

    const books = await db.books.toArray();
    const emotionId = pick<EmotionId>([1, 2, 3, 4]);
    const memo = `[DEV] 테스트 기록 ${i + 1}`;

    const res =
      books.length > 0
        ? await feedAnimal({ bookId: pick(books).id, emotionId, memo })
        : await feedAnimal({
          newBook: {
            title: "테스트 책",
            genre: pick<Genre>(TEST_GENRES),
            author: "DEV",
          },
          emotionId,
          memo,
        });

    first ??= res;
    last = res;
    feedCount++;

    const { prevAnimal, currentAnimal } = res;
    if (currentAnimal.isCompleted || currentAnimal.stage !== prevAnimal.stage) {
      break;
    }
  }

  if (!first || !last) return null;

  return {
    prevAnimal: first.prevAnimal,
    currentAnimal: last.currentAnimal,
    feedCount,
  };
}
