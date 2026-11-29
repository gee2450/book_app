import { useState } from "react";

import { useBackupImport } from "@/features/backup";
import { BackupImportDialogs } from "@/screens/components/backup";
import { PillButton } from "@/shared";
import { useT } from "@/shared/i18n";
import SettingsItem from "../../SettingsItem";
import { useUndoImport, type UndoResult } from "./useUndoImport";

export default function View() {
  const t = useT();
  const [notice, setNotice] = useState<{ text: string; error?: boolean } | null>(null);

  const undoImport = useUndoImport();
  const backupImport = useBackupImport({
    onImported: () => {
      undoImport.startUndoWindow();
      setNotice({ text: t.settings.data.importDone });
    },
  });
  const busy = backupImport.busy || undoImport.undoing;

  const undoNotice: Record<UndoResult, { text: string; error?: boolean }> = {
    done: { text: t.settings.data.undoDone },
    expired: { text: t.settings.data.undoExpired, error: true },
    failed: { text: t.settings.data.undoFailed, error: true },
  };

  const handlePick = () => {
    setNotice(null);
    backupImport.pickFile();
  };

  const handleUndo = async () => {
    setNotice(undoNotice[await undoImport.undo()]);
  };

  return (
    <SettingsItem
      label={t.settings.data.import}
      control={
        <>
          <PillButton onClick={handlePick} disabled={busy}>
            {backupImport.busy ? t.settings.data.importing : t.settings.data.importButton}
          </PillButton>
          {/* 카드 바로 아래에 두면 divide-y 구분선이 하나 더 생긴다 */}
          <BackupImportDialogs state={backupImport} />
        </>
      }
      description={
        <>
          {t.settings.data.importDescription}
          {notice && (
            <span
              role="status"
              className={`mt-1 block font-bold ${notice.error ? "text-[#B43C32]" : "text-[#4C342E]"}`}
            >
              {notice.text}
            </span>
          )}
          {undoImport.canUndo && (
            <span className="mt-2 flex items-center justify-between gap-3 rounded-lg bg-[#F3DED6] px-3 py-2">
              <span>{t.settings.data.undoHint}</span>
              <PillButton onClick={handleUndo} disabled={busy}>
                {t.settings.data.undo}
              </PillButton>
            </span>
          )}
        </>
      }
    />
  );
}
