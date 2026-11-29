import {
  DAY_START_HOUR_OPTIONS,
  setDayStartHour,
  useDayStartHour,
} from "@/shared/lib/readingDate";
import { useT } from "@/shared/i18n";
import SettingsItem from "../SettingsItem";
import SettingsSelect from "../SettingsSelect";

export default function DayStartHourSetting() {
  const t = useT();
  const dayStartHour = useDayStartHour();

  const options = DAY_START_HOUR_OPTIONS.map((hour) => ({
    value: hour,
    label: t.settings.hourOption(hour),
  }));

  return (
    <SettingsItem
      label={t.settings.dayStartHour}
      htmlFor="day-start-hour"
      control={
        <SettingsSelect
          id="day-start-hour"
          value={dayStartHour}
          options={options}
          onChange={setDayStartHour}
        />
      }
      description={t.settings.dayStartHourDescription(dayStartHour)}
    />
  );
}
