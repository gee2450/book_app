import SettingsItem from "../SettingsItem";
import SettingsSelect from "../SettingsSelect";

const OPTIONS = [
  { value: "ko", label: "한국어" },
  { value: "en", label: "English" },
];

export default function LanguageSetting() {
  return (
    <SettingsItem
      label="언어"
      htmlFor="language"
      control={<SettingsSelect id="language" value="ko" options={OPTIONS} onChange={() => {}} />}
    />
  );
}
