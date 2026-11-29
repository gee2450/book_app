import { TopBar } from "@/shared";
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
  const goBack = useGoBack("/home");

  return (
    <div className="flex flex-col h-full w-full">
      <TopBar title="설정" onBack={goBack} />

      <SettingsFrame>
        <SettingsSection title="일반">
          <LanguageSetting />
        </SettingsSection>

        <SettingsSection title="기록">
          <DayStartHourSetting />
        </SettingsSection>

        <SettingsSection title="데이터">
          <BackupExportSetting />
          <BackupImportSetting />
        </SettingsSection>

        <SettingsSection title="앱 정보">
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
