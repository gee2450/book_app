import Dexie, { type Table } from "dexie";

import type { AnimalType } from "@/entities/animal/model/types";
import type { Genre } from "@/entities/book/model/types";
import type { EmotionId } from "@/entities/emotion/model/types";
import { DEFAULT_DAY_START_HOUR, getReadingDate } from "@/shared/lib/readingDate";

const APP_DB_NAME = "book-habit-db";

export type ISODateTimeString = string;

export type ReadingDateString = string;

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

  streakStartDate?: ReadingDateString | null;
  lastFeedDate?: ReadingDateString | null;

  /** stage=4 되는 순간 결정 (nullable) */
  favoriteGenre?: Genre | null;
};

type V1RecordRow = RecordRow & {
  date?: ISODateTimeString;
};

type V2CurrentAnimalRow = CurrentAnimalRow & {
  lastFeedAt?: ISODateTimeString | null;
  streakStartedAt?: ISODateTimeString | null;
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

  recordedAt: ISODateTimeString;

  /** 기록할 때의 하루 시작 시간으로 계산해 저장한다. 나중에 설정을 바꿔도 지난 기록은 그대로다. */
  readingDate: ReadingDateString;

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
    super(APP_DB_NAME);

    // NOTE: version(1)에는 upgrade()가 호출되지 않는다.
    //       스키마를 바꿀 땐 다음 버전에 .stores(...).upgrade(...)를 추가할 것.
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

    // v3: 독서 날짜(readingDate) 추가.
    // 기존 기록·현재 동물에는 독서 날짜가 없으므로 기본값(새벽 4시) 기준으로 한 번 채워 넣는다.
    this.version(3)
      .stores({
        records:
          "id, animalId, bookId, recordedAt, readingDate, [animalId+bookId+recordedAt], [animalId+recordedAt], [bookId+recordedAt], [animalId+readingDate]",
      })
      .upgrade(async (tx) => {
        await tx
          .table<RecordRow, string>("records")
          .toCollection()
          .modify((r) => {
            if (!r.readingDate) {
              r.readingDate = getReadingDate(r.recordedAt, DEFAULT_DAY_START_HOUR);
            }
          });

        // v2까지는 시각(lastFeedAt·streakStartedAt)으로 저장했다. 독서 날짜로 바꾸고 시각은 지운다.
        await tx
          .table<V2CurrentAnimalRow, "current">("current_animal")
          .toCollection()
          .modify((c) => {
            if (c.lastFeedDate === undefined) {
              c.lastFeedDate = c.lastFeedAt
                ? getReadingDate(c.lastFeedAt, DEFAULT_DAY_START_HOUR)
                : null;
            }
            if (c.streakStartDate === undefined) {
              c.streakStartDate = c.streakStartedAt
                ? getReadingDate(c.streakStartedAt, DEFAULT_DAY_START_HOUR)
                : null;
            }
            delete c.lastFeedAt;
            delete c.streakStartedAt;
          });
      });
  }
}

export const db = new AppDb();

/** 읽기만 해도 빈 DB가 생기므로, DB가 없을 수 있는 곳(초기화 직후)에서 먼저 확인한다 */
export async function appDbExists(): Promise<boolean> {
  return db.isOpen() || Dexie.exists(APP_DB_NAME);
}

/** 다음에 쓸 때 다시 만들어지게 자동 열기는 켜 둔다 */
export async function deleteAppDb() {
  await db.delete({ disableAutoOpen: false });
}