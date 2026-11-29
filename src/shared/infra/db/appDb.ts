import Dexie, { type Table } from "dexie";

import type { AnimalType } from "@/entities/animal/model/types";
import type { Genre } from "@/entities/book/model/types";
import type { EmotionId } from "@/entities/emotion/model/types";

export type ISODateTimeString = string;

/** ----------------------------
 *  tables (v1)
 *  ---------------------------- */

export type AnimalRow = {
  id: string;
  name: string;
  type: AnimalType; // e.g. "fox"
};

export type CurrentAnimalRow = {
  /** ✅ 싱글톤 키 */
  id: "current";

  /** 현재 성장중인 동물 id */
  animalId: string;

  /** 누적 먹이 횟수 */
  feedCnt: number;

  /** feedCnt에 따라 변함 */
  stage: 1 | 2 | 3 | 4 | 5;

  startedAt: ISODateTimeString;
  
  streakStartedAt?: ISODateTimeString | null;
  lastFeedAt?: ISODateTimeString | null;

  /** stage=4 되는 순간 결정 (nullable) */
  favoriteGenre?: Genre | null;
};

type V1RecordRow = RecordRow & {
  date?: ISODateTimeString;
};

export type BookRow = {
  id: string;

  title: string;
  genre: Genre;

  author?: string | null;

  /** image url / asset key / base64 key 등 */
  img?: Blob | null;

  memo?: string | null;

  /** 가장 최근 기록 추가 시각 */
  updatedAt: ISODateTimeString;
};

export type RecordRow = {
  id: string;

  animalId: string;
  bookId: string;

  /** 기록 날짜 */
  recordedAt: ISODateTimeString;

  /** 먹일 당시 스냅샷 */
  stage: 1 | 2 | 3 | 4 | 5;
  favoriteGenre?: Genre | null;
  genreSnapshot: Genre;

  emotionId?: EmotionId | null;
  memo?: string | null;
};

export type BookGenreRecordCntRow = {
  animalId: string;
  bookId: string;
  genre: Genre;

  count: number; // default 0
};

export type JourneyRow = {
  /** ✅ PK = animalId */
  animalId: string;

  favoriteGenre: Genre;
  feedCnt: number;
  totalRecordCnt: number;

  startedAt: ISODateTimeString;
  endedAt: ISODateTimeString;
};

/** ----------------------------
 *  Dexie DB
 *  ---------------------------- */

export class AppDb extends Dexie {
  animals!: Table<AnimalRow, string>;
  current_animal!: Table<CurrentAnimalRow, "current">;
  books!: Table<BookRow, string>;
  records!: Table<RecordRow, string>;
  book_genre_record_cnt!: Table<BookGenreRecordCntRow, [string, string, Genre]>;
  journeys!: Table<JourneyRow, string>; 

  constructor() {
    super("book-habit-db");

    // NOTE: version(1)에는 upgrade()가 호출되지 않는다.
    //       스키마를 바꿀 땐 version(2).stores(...).upgrade(...)를 추가할 것.
    this.version(1)
      .stores({
        // animals: (id) pk
        animals: "id",

        // current_animal: (id="current") pk
        current_animal: "id",

        // books: (id), (title), (updatedAt)
        books: "id, title, updatedAt, genre",

        // records indexes:
        // (animalId, bookId, date), (animalId, date), (bookId, date), (date)
        records:
          "id, animalId, bookId, date, [animalId+bookId+date], [animalId+date], [bookId+date]",

        // book_genre_record_cnt indexes:
        // pk (animalId, bookId, genre), plus (animalId, bookId), (animalId, genre)
        book_genre_record_cnt:
          "[animalId+bookId+genre], animalId, bookId, genre, [animalId+bookId], [animalId+genre]",

        // journeys indexes:
        journeys: "animalId, [favoriteGenre+endedAt], endedAt",
      });

    // v2: 기록 시각 칸 이름 date → recordedAt (date라는 이름이 날짜처럼 읽혀서)
    this.version(2)
      .stores({
        records:
          "id, animalId, bookId, recordedAt, [animalId+bookId+recordedAt], [animalId+recordedAt], [bookId+recordedAt]",
      })
      .upgrade(async (tx) => {
        await tx
          .table<V1RecordRow, string>("records")
          .toCollection()
          .modify((r) => {
            if (r.date !== undefined) {
              r.recordedAt = r.date;
              delete r.date;
            }
          });
      });
  }
}

export const db = new AppDb();