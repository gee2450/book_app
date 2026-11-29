import { useState } from "react";
import { useBackupImport } from "@/features/backup";

import { BackupImportDialogs } from "@/screens/components/backup";
import { PillButton } from "@/shared";
import { useT } from "@/shared/i18n";
import SettingsItem from "../../SettingsItem";

export default function View() {
  const t = useT();
  const [notice, setNotice] = useState<string | null>(null);

  const backupImport = useBackupImport({
    onImported: () => setNotice(t.settings.data.importDone),
  });

  const handlePick = () => {
    setNotice(null);
    backupImport.pickFile();
  };

  return (
    <SettingsItem
      label={t.settings.data.import}
      control={
        <>
          <PillButton onClick={handlePick} disabled={backupImport.busy}>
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
            <span role="status" className="mt-1 block font-bold text-[#4C342E]">
              {notice}
            </span>
          )}
        </>
      }
    />
  );
}
