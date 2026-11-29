import SettingsItem from "../SettingsItem";
import SettingsSelect from "../SettingsSelect";

const OPTIONS = [0, 1, 2, 3, 4, 5, 6].map((hour) => ({
  value: hour,
  label: hour === 0 ? "자정 (0시)" : `새벽 ${hour}시`,
}));

export default function DayStartHourSetting() {
  return (
    <SettingsItem
      label="하루 시작 시간"
      htmlFor="day-start-hour"
      control={<SettingsSelect id="day-start-hour" value={4} options={OPTIONS} onChange={() => {}} />}
      description="깊은 밤의 독서도 새벽 4시까지는 그날의 이야기로 남아요"
    />
  );
}
