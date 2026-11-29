import type { EmotionId } from "@/entities/emotion/model/types";
import type { CurrentAnimal } from "@/entities/animal/model/types";
import type { BookRow } from "@/shared/infra/db/appDb";

/** 아직 DB에 없는(새로 입력한) 책 */
export type NewBookInput = Omit<BookRow, "id" | "updatedAt">;

export type FeedAnimalInput = (
  | { bookId: string; newBook?: never }
  | { bookId?: never; newBook: NewBookInput }
) & {
  recordedAt?: string;
  emotionId: EmotionId;
  memo?: string | null;
};

export type FeedAnimalResult = {
  currentAnimal: CurrentAnimal;
  /** 직전 상태 (단계 변화 판단용) */
  prevAnimal: CurrentAnimal;
  bookId: string;
  readingDate: string;
  countedAsFeed: boolean;
};
