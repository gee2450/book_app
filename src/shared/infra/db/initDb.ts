import {
  db,
  type AnimalRow,
  type BookGenreRecordCntRow,
  type BookRow,
  type CurrentAnimalRow,
  type JourneyRow,
  type RecordRow,
} from "./appDb";
import { DEFAULT_DAY_START_HOUR, getReadingDate } from "@/shared/lib/readingDate";

type DummyData = {
  animals?: AnimalRow[];
  current_animal?: CurrentAnimalRow | null;
  books?: BookRow[];
  /** 더미 JSON은 v1 모양(date)이라 시딩할 때 recordedAt·readingDate로 바꾼다 */
  records?: (Omit<RecordRow, "recordedAt" | "readingDate"> & { date: string; readingDate?: string })[];
  book_genre_record_cnt?: BookGenreRecordCntRow[];
  journeys?: JourneyRow[];
};

/** 더미 데이터(약 150KB)는 처음 실행할 때만 필요하므로 별도 청크로 지연 로딩 */
async function loadDummyData(): Promise<DummyData> {
  const mod = await import("./dummyData.json");
  return mod.default as DummyData;
}

/** ---------------------------------------
 *  시딩용 normalize (스키마 필드만!)
 *  -------------------------------------- */
function normalizeDummy(dummyData: DummyData) {
  const animals: AnimalRow[] = (dummyData.animals ?? []).map((a) => ({
    id: a.id,
    name: a.name ?? "",
    type: a.type,
  }));

  const books: BookRow[] = (dummyData.books ?? []).map((b) => ({
    id: b.id,
    title: b.title,
    genre: b.genre,
    author: b.author ?? null,
    img: b.img,
    memo: b.memo ?? null,
    updatedAt: b.updatedAt,
  }));

  const records: RecordRow[] = (dummyData.records ?? []).map((r) => ({
    id: r.id,
    animalId: r.animalId,
    bookId: r.bookId,
    recordedAt: r.date,
    readingDate: r.readingDate ?? getReadingDate(r.date, DEFAULT_DAY_START_HOUR),
    stage: r.stage,
    favoriteGenre: r.favoriteGenre ?? null,
    genreSnapshot: r.genreSnapshot,
    emotionId: r.emotionId,
    memo: r.memo ?? null,
  }));

  const bookGenreCnt: BookGenreRecordCntRow[] = (dummyData.book_genre_record_cnt ?? []).map(
    (x) => ({
      animalId: x.animalId,
      bookId: x.bookId,
      genre: x.genre,
      count: x.count ?? 0,
    })
  );

  const journeys: JourneyRow[] = (dummyData.journeys ?? []).map((j) => ({
    animalId: j.animalId,
    favoriteGenre: j.favoriteGenre,
    feedCnt: j.feedCnt,
    totalRecordCnt: j.totalRecordCnt,
    startedAt: j.startedAt,
    endedAt: j.endedAt,
  }));

  return { animals, books, records, bookGenreCnt, journeys };
}

/** ---------------------------------------
 *  완전 초기 상태 판별
 *  -------------------------------------- */
async function isFreshDb() {
  const [recordCount, journeyCount, animalCount, bookCount] = await Promise.all([
    db.records.count(),
    db.journeys.count(),
    db.animals.count(),
    db.books.count(),
  ]);

  return recordCount === 0 && journeyCount === 0 && animalCount === 0 && bookCount === 0;
}

/** 전체 초기화·백업 불러오기를 한 뒤에는 DB가 비어 있어도 더미 데이터를 넣지 않는다 */
const SEED_DISABLED_KEY = "book-app-seed-disabled";

export function disableDummySeed() {
  localStorage.setItem(SEED_DISABLED_KEY, "1");
}

function isDummySeedDisabled() {
  return localStorage.getItem(SEED_DISABLED_KEY) === "1";
}

/** ---------------------------------------
 *  ✅ 외부에서 호출하는 메인 init
 *  -------------------------------------- */
export async function initDb() {
  if (isDummySeedDisabled()) return;

  await db.open();
  if (!(await isFreshDb())) return;

  // IndexedDB 트랜잭션 안에서는 네트워크(동적 import)를 기다리면 트랜잭션이 끝나버리므로
  // 데이터를 먼저 불러온 뒤 트랜잭션을 연다.
  const { animals, books, records, bookGenreCnt, journeys } = normalizeDummy(
    await loadDummyData(),
  );

  await db.transaction("rw", db.tables, async () => {
    // 그 사이 다른 탭에서 시딩했을 수도 있으니 한 번 더 확인
    if (!(await isFreshDb())) return;

    if (animals.length) await db.animals.bulkPut(animals);
    if (books.length) await db.books.bulkPut(books);
    if (records.length) await db.records.bulkPut(records);
    if (bookGenreCnt.length) await db.book_genre_record_cnt.bulkPut(bookGenreCnt);
    if (journeys.length) await db.journeys.bulkPut(journeys);
  });
}

/** ---------------------------------------
 *  개발용: 전체 초기화(싹 지우기)
 *  -------------------------------------- */
export async function resetDb() {
  await db.open();
  await db.transaction("rw", db.tables, async () => {
    await db.records.clear();
    await db.book_genre_record_cnt.clear();
    await db.journeys.clear();
    await db.current_animal.clear();
    await db.books.clear();
    await db.animals.clear();
  });
}

/** ---------------------------------------
 *  개발용: reset 후 더미 재시딩
 *  -------------------------------------- */
export async function reseedDb() {
  localStorage.removeItem(SEED_DISABLED_KEY);
  await resetDb();
  await initDb();
}
