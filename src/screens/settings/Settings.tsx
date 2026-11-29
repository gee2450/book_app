import { TopBar } from "@/shared";
import { useT } from "@/shared/i18n";
import { useGoBack } from "@/shared/lib/useGoBack";
import {
  AppVersionSetting,
  BackupExportSetting,
  BackupImportSetting,
  DayStartHourSetting,
  FeedbackSetting,
  LanguageSetting,
  ResetSetting,
  SettingsFrame,
  SettingsSection,
} from "./components";

export default function SettingsScreen() {
  const t = useT();
  const goBack = useGoBack("/home");

  return (
    <div className="flex flex-col h-full w-full">
      <TopBar title={t.settings.title} onBack={goBack} />

      <SettingsFrame>
        <SettingsSection title={t.settings.general}>
          <LanguageSetting />
        </SettingsSection>

        <SettingsSection title={t.settings.readingHabit}>
          <DayStartHourSetting />
        </SettingsSection>

        <SettingsSection title={t.settings.data.title}>
          <BackupExportSetting />
          <BackupImportSetting />
        </SettingsSection>

        <SettingsSection title={t.settings.about.title}>
          <AppVersionSetting />
          <FeedbackSetting />
        </SettingsSection>

        <div className="mt-4">
          <ResetSetting />
        </div>
      </SettingsFrame>
    </div>
  );
}
