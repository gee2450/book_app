import { clearLastBackupAt, deleteUndoSnapshot } from "@/features/backup";
import { deleteAppDb } from "@/shared/infra/db/appDb";
import { disableDummySeed } from "@/shared/infra/db/initDb";
import { DEFAULT_DAY_START_HOUR, setDayStartHour } from "@/shared/lib/readingDate";

/** 언어는 화면이 갑자기 다른 말로 바뀌지 않도록 그대로 둔다 */
export async function resetAllData() {
  await deleteAppDb();
  await deleteUndoSnapshot();
  setDayStartHour(DEFAULT_DAY_START_HOUR);
  clearLastBackupAt();
  disableDummySeed();
}
