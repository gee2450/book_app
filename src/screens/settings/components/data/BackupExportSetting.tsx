import { PillButton } from "@/shared";
import SettingsItem from "../SettingsItem";

export default function BackupExportSetting() {
  return (
    <SettingsItem
      label="백업 내보내기"
      control={<PillButton>내보내기</PillButton>}
      description={
        <>
          독서 기록, 여우, 설정을 파일 하나로 저장해요
          <span className="mt-1 block font-bold">아직 백업하지 않았어요</span>
        </>
      }
    />
  );
}
