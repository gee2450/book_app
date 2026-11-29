/**
 * 백업 파일(JSON) 형식.
 *
 * { app: "yeoubi", schemaVersion: 1, exportedAt: ISO 시간, data: { tables, settings } }
 */

export const BACKUP_APP_ID = "yeoubi";
export const BACKUP_SCHEMA_VERSION = 1;

export type BackupFile = {
  app: typeof BACKUP_APP_ID;
  schemaVersion: number;
  exportedAt: string;
  data: unknown;
};

/** JSON 안에서 책 표지 이미지(Blob)를 나타내는 모양 */
export type EncodedBlob = { $blob: string };
