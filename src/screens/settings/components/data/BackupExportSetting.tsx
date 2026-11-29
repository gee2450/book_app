import { PillButton } from "@/shared";
import { useT } from "@/shared/i18n";
import SettingsItem from "../SettingsItem";

export default function BackupExportSetting() {
  const t = useT();

  return (
    <SettingsItem
      label={t.settings.data.export}
      control={<PillButton>{t.settings.data.exportButton}</PillButton>}
      description={
        <>
          {t.settings.data.exportDescription}
          <span className="mt-1 block font-bold">{t.settings.data.lastBackup(null)}</span>
        </>
      }
    />
  );
}
