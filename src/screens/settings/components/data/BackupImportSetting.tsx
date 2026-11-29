import { PillButton } from "@/shared";
import { useT } from "@/shared/i18n";
import SettingsItem from "../SettingsItem";

export default function BackupImportSetting() {
  const t = useT();

  return (
    <SettingsItem
      label={t.settings.data.import}
      control={<PillButton>{t.settings.data.importButton}</PillButton>}
      description={t.settings.data.importDescription}
    />
  );
}
