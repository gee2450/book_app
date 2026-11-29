import { PillButton } from "@/shared";
import { useT } from "@/shared/i18n";
import SettingsItem from "../SettingsItem";

export default function FeedbackSetting() {
  const t = useT();

  return (
    <SettingsItem
      label={t.settings.about.feedback}
      control={<PillButton>{t.settings.about.feedbackMail}</PillButton>}
      description={t.settings.about.feedbackDescription}
    />
  );
}
