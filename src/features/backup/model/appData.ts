import {
  db,
  type AnimalRow,
  type BookGenreRecordCntRow,
  type BookRow,
  type CurrentAnimalRow,
  type JourneyRow,
  type RecordRow,
} from "@/shared/infra/db/appDb";
import { getLanguage, type Language } from "@/shared/i18n";
import { getDayStartHour } from "@/shared/lib/readingDate";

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
