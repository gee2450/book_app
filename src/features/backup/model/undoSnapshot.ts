import Dexie, { type Table } from "dexie";
import type { AppData } from "./appData";

/**
 * 오래된 보관본으로 되돌리면 그 사이 남긴 기록이 사라지므로, 불러온 직후에만 되돌릴 수 있게 시간을 제한한다.
 * 보관본이 없을 땐 DB 자체를 지워 둔다 (읽기만 해도 빈 DB가 생기므로 있는지 먼저 확인).
 */
const UNDO_DB_NAME = "book-habit-undo-db";

export const UNDO_WINDOW_MS = 30 * 60 * 1000;

type SnapshotRow = {
  id: "beforeImport";
  createdAt: number;
  data: AppData;
  lastBackupAt: string | null;
};

class UndoDb extends Dexie {
  snapshots!: Table<SnapshotRow, "beforeImport">;

  constructor() {
    super(UNDO_DB_NAME);
    this.version(1).stores({ snapshots: "id" });
  }
}

const undoDb = new UndoDb();

export async function saveUndoSnapshot(data: AppData, lastBackupAt: string | null) {
  // 시간 제한은 실제 시각 기준 (DEV 날짜 이동과 상관없이)
  await undoDb.snapshots.put({ id: "beforeImport", createdAt: Date.now(), data, lastBackupAt });
}

export async function getUndoSnapshot(): Promise<SnapshotRow | null> {
  if (!undoDb.isOpen() && !(await Dexie.exists(UNDO_DB_NAME))) return null;

  const row = await undoDb.snapshots.get("beforeImport");
  if (!row || Date.now() - row.createdAt > UNDO_WINDOW_MS) {
    await deleteUndoSnapshot();
    return null;
  }
  return row;
}

/** 설정 화면에 다시 안 들어가도 지난 보관본이 남지 않게, 앱을 켤 때 부른다 */
export async function discardExpiredUndoSnapshot() {
  await getUndoSnapshot();
}

export async function deleteUndoSnapshot() {
  await undoDb.delete({ disableAutoOpen: false });
}
