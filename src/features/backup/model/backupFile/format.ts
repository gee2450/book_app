import type { AppData } from "../appData";

/**
 * 백업 파일(JSON) 형식.
 *
 * { app: "yeoubi", schemaVersion: 1, exportedAt: ISO 시간, data: { tables, settings } }
 *
 * schemaVersion은 "백업 파일 모양"의 버전이다 (Dexie DB 버전과는 따로 센다).
 * 데이터 구조가 바뀌면 BACKUP_SCHEMA_VERSION을 1 올리고 migrate.ts에 변환 함수를 추가한다.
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

export type ParsedBackup = {
  exportedAt: string;
  data: AppData;
};

export type BackupErrorReason = "notJson" | "notYeoubi" | "newerVersion" | "corrupted";

export class BackupError extends Error {
  readonly reason: BackupErrorReason;

  constructor(reason: BackupErrorReason, detail?: string) {
    super(detail ? `${reason}: ${detail}` : reason);
    this.reason = reason;
  }
}
