import NineSliceBox from "@/shared/NineSliceBox";
import { ui } from "@/assets/images";
import { useT } from "@/shared/i18n";


type HintBoxProps = {
  className?: string;
};

function HintBox({ className }: HintBoxProps) {
  const t = useT();
  return (
    <div className="w-full px-3">
      <NineSliceBox
        frameUrl={ui("hintbox.webp")}
        slice="200 150 200 150"
        borderWidth="10px"
        imageWidth="35px 30px 35px 30px"
        fill
        className={[
          "w-full h-13",
          "flex items-center justify-center",
          "text-center",
          "px-4",
          className,
        ]
          .filter(Boolean)
          .join(" ")}
      >
        {t.feed.hint}
      </NineSliceBox>
    </div>
  );
}

export default HintBox;
