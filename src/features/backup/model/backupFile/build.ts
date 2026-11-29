import type { AppData } from "../appData";
import { BACKUP_APP_ID, BACKUP_SCHEMA_VERSION, type BackupFile, type EncodedBlob } from "./format";

function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });
}

export async function toBackupFile(data: AppData, exportedAt: string): Promise<BackupFile> {
  const books = await Promise.all(
    data.tables.books.map(async (book) => ({
      ...book,
      img:
        book.img instanceof Blob
          ? ({ $blob: await blobToDataUrl(book.img) } satisfies EncodedBlob)
          : (book.img ?? null),
    })),
  );

  return {
    app: BACKUP_APP_ID,
    schemaVersion: BACKUP_SCHEMA_VERSION,
    exportedAt,
    data: { ...data, tables: { ...data.tables, books } },
  };
}
