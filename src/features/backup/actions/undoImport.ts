import {
  clearLastBackupAt,
  deleteUndoSnapshot,
  getUndoSnapshot,
  setLastBackupAt,
  writeAppData,
} from "../model";

/** 되돌렸으면 true */
export async function undoImport(): Promise<boolean> {
  const snapshot = await getUndoSnapshot();
  if (!snapshot) return false;

  await writeAppData(snapshot.data);
  if (snapshot.lastBackupAt) setLastBackupAt(snapshot.lastBackupAt);
  else clearLastBackupAt();
  await deleteUndoSnapshot();
  return true;
}
