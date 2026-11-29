import { pillClassName } from "@/shared";

export default function ResetSetting() {
  return (
    <button type="button" className={pillClassName("danger", "w-full py-3 active:scale-[0.98]")}>
      전체 초기화
    </button>
  );
}
