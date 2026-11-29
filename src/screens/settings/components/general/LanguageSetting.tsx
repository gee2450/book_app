import { LANGUAGE_OPTIONS, setLanguage, useLanguage, useT } from "@/shared/i18n";
import SettingsItem from "../SettingsItem";
import SettingsSelect from "../SettingsSelect";

export default function LanguageSetting() {
  const t = useT();
  const language = useLanguage();

  return (
    <SettingsItem
      label={t.settings.language}
      htmlFor="language"
      control={
        <SettingsSelect
          id="language"
          value={language}
          options={LANGUAGE_OPTIONS}
          onChange={setLanguage}
        />
      }
    />
  );
}
