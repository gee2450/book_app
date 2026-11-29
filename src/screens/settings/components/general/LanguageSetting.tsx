import { LANGUAGE_OPTIONS, useT } from "@/shared/i18n";
import SettingsItem from "../SettingsItem";
import SettingsSelect from "../SettingsSelect";

export default function LanguageSetting() {
  const t = useT();

  return (
    <SettingsItem
      label={t.settings.language}
      htmlFor="language"
      control={<SettingsSelect id="language" value="ko" options={LANGUAGE_OPTIONS} onChange={() => {}} />}
    />
  );
}
