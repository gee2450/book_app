import { useState } from "react";

import { BACKUP_REMIND_DAYS, exportBackup, useDaysSinceLastBackup } from "@/features/backup";
import { useT } from "@/shared/i18n";
import { PillButton } from "@/shared";
import SettingsItem from "../SettingsItem";

export default function BackupExportSetting() {
  const t = useT();
  const days = useDaysSinceLastBackup();
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);

  const needsReminder = days !== null && days >= BACKUP_REMIND_DAYS;

  const handleExport = async () => {
    setBusy(true);
    setFailed(false);
    try {
      await exportBackup();
    } catch (e) {
      console.error("exportBackup failed", e);
      setFailed(true);
    } finally {
      setBusy(false);
    }
  };

  return (
    <SettingsItem
      label={t.settings.data.export}
      control={
        <PillButton
          onClick={handleExport}
          disabled={busy}
          variant={needsReminder ? "primary" : "default"}
        >
          {busy ? t.settings.data.exporting : t.settings.data.exportButton}
        </PillButton>
      }
      description={
        <>
          {t.settings.data.exportDescription}
          {needsReminder ? (
            <span className="mt-2 block rounded-lg bg-[#F6D9B8] px-3 py-2 font-bold text-[#8A4B1C]">
              {t.settings.data.lastBackup(days)}
              <span className="mt-0.5 block font-normal">{t.settings.data.backupReminder}</span>
            </span>
          ) : (
            <span className="mt-1 block font-bold">{t.settings.data.lastBackup(days)}</span>
          )}
          {failed && (
            <span role="alert" className="mt-1 block text-[#B43C32]">
              {t.settings.data.exportFailed}
            </span>
          )}
        </>
      }
    />
  );
}
