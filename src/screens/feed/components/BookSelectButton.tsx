import NineSliceBox from "@/shared/NineSliceBox";
import { ui } from "@/assets/images";
import { useT } from "@/shared/i18n";


type BookSelectButtonProps = {
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
};

function BookSelectButton({
  onClick,
  disabled = false,
  className,
}: BookSelectButtonProps) {
  const t = useT();
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className={[
        "w-full",
        "h-18",
        "p-0 shrink-0",
        "bg-transparent",
        "border-none",
        disabled ? "opacity-60 cursor-not-allowed" : "cursor-pointer",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <NineSliceBox
        frameUrl={ui("button1.webp")}
        slice="120" 
        borderWidth="10px"
        imageWidth="30px"
        fill
        className={[
          "w-full",
          "h-full",
          "flex items-center justify-between",
          "px-4",
          "text-xl font-bold",
          "leading-none",
        ].join(" ")}
      >
        {/* 왼쪽: 책 아이콘 + 텍스트 */}
        <div className="flex items-center gap-2 -translate-y-0.5">
          <span className="translate-y-px">📖</span>
          <span className="translate-y-px">{t.feed.selectBook}</span>
        </div>

        {/* 오른쪽: 화살표 */}
        <span className="-translate-y-1 text-2xl">›</span>
      </NineSliceBox>
    </button>
  );
}

export default BookSelectButton;
