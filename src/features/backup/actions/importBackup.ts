import { disableDummySeed } from "@/shared/infra/db/initDb";
import {
  getLastBackupAt,
  isAppDataEmpty,
  parseBackupFile,
  type ParsedBackup,
  readAppData,
  saveUndoSnapshot,
  setLastBackupAt,
  writeAppData,
} from "../model";

export async function readBackupFile(file: File): Promise<ParsedBackup> {
  return parseBackupFile(await file.text());
}

/** 불러온 직후의 데이터는 그 백업 파일과 같으므로, 마지막 백업 날짜도 파일 날짜로 맞춘다 */
export async function importBackup(backup: ParsedBackup) {
  if (!(await isAppDataEmpty())) await saveUndoSnapshot(await readAppData(), getLastBackupAt());
  await writeAppData(backup.data);
  setLastBackupAt(backup.exportedAt);
  disableDummySeed();
}
