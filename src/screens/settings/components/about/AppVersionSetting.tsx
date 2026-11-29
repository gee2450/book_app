import SettingsItem from "../SettingsItem";

export default function AppVersionSetting() {
  return (
    <SettingsItem
      label="버전"
      control={<span className="text-base font-bold text-[#7A5A50]">v0.0.0</span>}
    />
  );
}
