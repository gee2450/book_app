import { useT } from "@/shared/i18n";
import SettingsItem from "../SettingsItem";

export default function AppVersionSetting() {
  const t = useT();

  return (
    <SettingsItem
      label={t.settings.about.version}
      control={<span className="text-base font-bold text-[#7A5A50]">v0.0.0</span>}
    />
  );
}
