import { format } from "date-fns";

import { getAppNow } from "@/shared/lib/appDate";
import { readAppData, setLastBackupAt, toBackupFile } from "../model";

export async function exportBackup() {
  const now = getAppNow();
  const file = await toBackupFile(await readAppData(), now.toISOString());

  const blob = new Blob([JSON.stringify(file)], { type: "application/json" });
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = `yeoubi-backup-${format(now, "yyyy-MM-dd")}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  // 바로 해제하면 일부 브라우저(iOS Safari 등)에서 다운로드가 시작되기 전에 끊긴다
  setTimeout(() => URL.revokeObjectURL(url), 60_000);

  setLastBackupAt(now.toISOString());
}
