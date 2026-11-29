import { pillClassName } from "@/shared";
import { useT } from "@/shared/i18n";

export default function ResetSetting() {
  const t = useT();

  return (
    <button type="button" className={pillClassName("danger", "w-full py-3 active:scale-[0.98]")}>
      {t.settings.data.reset}
    </button>
  );
}
