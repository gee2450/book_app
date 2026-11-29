import {
  appDbExists,
  db,
  type AnimalRow,
  type BookGenreRecordCntRow,
  type BookRow,
  type CurrentAnimalRow,
  type JourneyRow,
  type RecordRow,
} from "@/shared/infra/db/appDb";
import { getLanguage, setLanguage, type Language } from "@/shared/i18n";
import { getDayStartHour, setDayStartHour } from "@/shared/lib/readingDate";

/** 책 표지(img)는 Blob 그대로 둔다. JSON으로 쓸 때만 backupFile.ts에서 글자로 바꾼다. */
export type AppData = {
  tables: {
    animals: AnimalRow[];
    current_animal: CurrentAnimalRow[];
    books: BookRow[];
    records: RecordRow[];
    book_genre_record_cnt: BookGenreRecordCntRow[];
    journeys: JourneyRow[];
  };
  settings: {
    language: Language;
    dayStartHour: number;
  };
};

export type TableName = keyof AppData["tables"];

export const TABLE_NAMES: readonly TableName[] = [
  "animals",
  "current_animal",
  "books",
  "records",
  "book_genre_record_cnt",
  "journeys",
];

export async function readAppData(): Promise<AppData> {
  await db.open();

  const [animals, current_animal, books, records, book_genre_record_cnt, journeys] =
    await db.transaction("r", db.tables, () =>
      Promise.all([
        db.animals.toArray(),
        db.current_animal.toArray(),
        db.books.toArray(),
        db.records.toArray(),
        db.book_genre_record_cnt.toArray(),
        db.journeys.toArray(),
      ]),
    );

  return {
    tables: { animals, current_animal, books, records, book_genre_record_cnt, journeys },
    settings: {
      language: getLanguage(),
      dayStartHour: getDayStartHour(),
    },
  };
}

export async function isAppDataEmpty(): Promise<boolean> {
  if (!(await appDbExists())) return true;

  const counts = await Promise.all([
    db.animals.count(),
    db.current_animal.count(),
    db.books.count(),
    db.records.count(),
    db.journeys.count(),
  ]);
  return counts.every((count) => count === 0);
}

/** 하나의 트랜잭션이라 중간에 실패하면 원래 데이터가 그대로 남는다 */
export async function writeAppData(data: AppData) {
  await db.open();

  await db.transaction("rw", db.tables, async () => {
    await Promise.all(db.tables.map((table) => table.clear()));

    const t = data.tables;
    await db.animals.bulkAdd(t.animals);
    await db.current_animal.bulkAdd(t.current_animal);
    await db.books.bulkAdd(t.books);
    await db.records.bulkAdd(t.records);
    await db.book_genre_record_cnt.bulkAdd(t.book_genre_record_cnt);
    await db.journeys.bulkAdd(t.journeys);
  });

  setLanguage(data.settings.language);
  setDayStartHour(data.settings.dayStartHour);
}
