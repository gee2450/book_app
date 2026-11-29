import { PillButton } from "@/shared";
import SettingsItem from "../SettingsItem";

export default function FeedbackSetting() {
  return (
    <SettingsItem
      label="피드백 보내기"
      control={<PillButton>메일 보내기</PillButton>}
      description="불편한 점이나 바라는 점을 알려주세요"
    />
  );
}
