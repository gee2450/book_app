import { ui } from "@/assets/images";
import { useT } from "@/shared/i18n";


export default function SaveButton({ onClick }: { onClick: () => void }) {
  const t = useT();
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={t.common.more}
      className="w-12 h-12 flex items-center justify-center active:scale-95"
    >
      <img
        src={ui("save.webp")}
        alt={ui("save.webp").toString()}
        className="w-[1.6rem] h-[1.6rem] object-contain opacity-100 pixelated"
      />
    </button>
  );
}