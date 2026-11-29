import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router";

import { exportBackup } from "@/features/backup";
import { resetAllData } from "@/features/resetData";
import { useT } from "@/shared/i18n";

export function useResetAll() {
  const t = useT();
  const qc = useQueryClient();
  const navigate = useNavigate();

  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<{ text: string; error?: boolean } | null>(null);

  const backupFirst = async () => {
    setBusy(true);
    try {
      await exportBackup();
      setMessage({ text: t.settings.data.resetBackupDone });
    } catch (e) {
      console.error("exportBackup failed", e);
      setMessage({ text: t.settings.data.exportFailed, error: true });
    } finally {
      setBusy(false);
    }
  };

  const reset = async () => {
    setBusy(true);
    try {
      await resetAllData();
      qc.clear();
      navigate("/", { replace: true });
    } catch (e) {
      console.error("resetAllData failed", e);
      setMessage({ text: t.settings.data.resetFailed, error: true });
      setBusy(false);
    }
  };

  return { busy, message, backupFirst, reset };
}
