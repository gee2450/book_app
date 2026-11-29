import { PillButton } from "@/shared";
import SettingsItem from "../SettingsItem";

export default function BackupImportSetting() {
  return (
    <SettingsItem
      label="불러오기"
      control={<PillButton>파일 선택</PillButton>}
      description="백업 파일로 데이터를 되살려요"
    />
  );
}
