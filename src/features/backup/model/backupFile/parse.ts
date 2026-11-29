import { getLanguage, type Language } from "@/shared/i18n";
import { DEFAULT_DAY_START_HOUR, MAX_DAY_START_HOUR, MIN_DAY_START_HOUR } from "@/shared/lib/readingDate";
import { TABLE_NAMES, type AppData, type TableName } from "../appData";
import {
  BACKUP_APP_ID,
  BACKUP_SCHEMA_VERSION,
  BackupError,
  type EncodedBlob,
  type ParsedBackup,
} from "./format";
import { migrate } from "./migrate";

function dataUrlToBlob(dataUrl: string): Blob {
  const match = /^data:([^;,]*)(;base64)?,(.*)$/s.exec(dataUrl);
  if (!match) throw new BackupError("corrupted", "bad image");

  const [, mime, isBase64, body] = match;
  if (!isBase64) return new Blob([decodeURIComponent(body)], { type: mime });

  let binary: string;
  try {
    binary = atob(body);
  } catch {
    throw new BackupError("corrupted", "bad image");
  }
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return new Blob([bytes], { type: mime });
}

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isEncodedBlob(value: unknown): value is EncodedBlob {
  return isObject(value) && typeof value.$blob === "string";
}

type FieldType = "string" | "number";

/** 이 칸만 맞으면 나머지 칸은 그대로 받는다 */
const REQUIRED_FIELDS: Record<TableName, Record<string, FieldType>> = {
  animals: { id: "string", type: "string" },
  current_animal: { id: "string", animalId: "string", feedCnt: "number", stage: "number" },
  books: { id: "string", title: "string", genre: "string", updatedAt: "string" },
  records: {
    id: "string",
    animalId: "string",
    bookId: "string",
    recordedAt: "string",
    readingDate: "string",
    stage: "number",
    genreSnapshot: "string",
  },
  book_genre_record_cnt: { animalId: "string", bookId: "string", genre: "string", count: "number" },
  journeys: {
    animalId: "string",
    favoriteGenre: "string",
    feedCnt: "number",
    totalRecordCnt: "number",
    startedAt: "string",
    endedAt: "string",
  },
};

function checkRows(name: TableName, rows: unknown): Record<string, unknown>[] {
  if (!Array.isArray(rows)) throw new BackupError("corrupted", `${name} is not a list`);

  const fields = Object.entries(REQUIRED_FIELDS[name]);
  rows.forEach((row, i) => {
    if (!isObject(row)) throw new BackupError("corrupted", `${name}[${i}]`);
    for (const [field, type] of fields) {
      if (typeof row[field] !== type) throw new BackupError("corrupted", `${name}[${i}].${field}`);
    }
  });
  return rows;
}

function parseSettings(value: unknown): AppData["settings"] {
  // 설정은 잘못돼 있어도 기록을 못 불러올 정도는 아니므로 기본값으로 채운다
  const s = isObject(value) ? value : {};
  const language: Language = s.language === "ko" || s.language === "en" ? s.language : getLanguage();
  const hour = s.dayStartHour;
  const dayStartHour =
    typeof hour === "number" &&
    Number.isInteger(hour) &&
    hour >= MIN_DAY_START_HOUR &&
    hour <= MAX_DAY_START_HOUR
      ? hour
      : DEFAULT_DAY_START_HOUR;

  return { language, dayStartHour };
}

function parseData(value: unknown): AppData {
  if (!isObject(value) || !isObject(value.tables)) throw new BackupError("corrupted", "data.tables");
  const rawTables = value.tables;

  const tables = Object.fromEntries(
    TABLE_NAMES.map((name) => [name, checkRows(name, rawTables[name])]),
  ) as Record<TableName, Record<string, unknown>[]>;

  if (tables.current_animal.length > 1 || tables.current_animal.some((c) => c.id !== "current")) {
    throw new BackupError("corrupted", "current_animal");
  }

  tables.books = tables.books.map((book) => ({
    ...book,
    img: isEncodedBlob(book.img) ? dataUrlToBlob(book.img.$blob) : (book.img ?? null),
  }));

  return {
    tables: tables as unknown as AppData["tables"],
    settings: parseSettings(value.settings),
  };
}

export function parseBackupFile(text: string): ParsedBackup {
  let json: unknown;
  try {
    json = JSON.parse(text);
  } catch {
    throw new BackupError("notJson");
  }

  if (!isObject(json)) throw new BackupError("notJson");
  if (json.app !== BACKUP_APP_ID) throw new BackupError("notYeoubi");

  const version = json.schemaVersion;
  if (typeof version !== "number" || !Number.isInteger(version) || version < 1) {
    throw new BackupError("corrupted", "schemaVersion");
  }
  if (version > BACKUP_SCHEMA_VERSION) throw new BackupError("newerVersion");

  const exportedAt = json.exportedAt;
  if (typeof exportedAt !== "string" || Number.isNaN(new Date(exportedAt).getTime())) {
    throw new BackupError("corrupted", "exportedAt");
  }

  return { exportedAt, data: parseData(migrate(json.data, version)) };
}
