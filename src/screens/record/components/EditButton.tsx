import { ui } from "@/assets/images";
import { useT } from "@/shared/i18n";


export default function EditButton({ onClick }: { onClick: () => void }) {
  const t = useT();
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={t.common.more}
      className="w-12 h-12 flex items-center justify-center active:scale-95"
    >
      <img
        src={ui("edit.webp")}
        alt={ui("edit.webp").toString()}
        className="w-7 h-7 object-contain opacity-100 pixelated"
      />
    </button>
  );
}