import { useT } from "@/shared/i18n";
import SettingsItem from "../SettingsItem";
import SettingsSelect from "../SettingsSelect";

const HOURS = [0, 1, 2, 3, 4, 5, 6];

export default function DayStartHourSetting() {
  const t = useT();
  const options = HOURS.map((hour) => ({ value: hour, label: t.settings.hourOption(hour) }));

  return (
    <SettingsItem
      label={t.settings.dayStartHour}
      htmlFor="day-start-hour"
      control={<SettingsSelect id="day-start-hour" value={4} options={options} onChange={() => {}} />}
      description={t.settings.dayStartHourDescription(4)}
    />
  );
}
