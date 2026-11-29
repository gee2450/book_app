import NineSliceBox from "@/shared/NineSliceBox";
import FitText from "@/shared/FitText";
import unknownFoxUrl from "@/assets/images/animals/fox/unknown.png";
import { ui } from "@/assets/images";
import { useT } from "@/shared/i18n";


type Props = {
  name: string;
  /** 칸이 좁아 name이 넘칠 때 ("Fox"/"여우" 뺀 이름) */
  shortName: string;
  imgUrl: string;
  metCount: number;
  onClick?: () => void;
  className?: string;
};

export default function ListItem({
  name,
  shortName,
  imgUrl,
  metCount,
  onClick,
  className,
}: Props) {
  const t = useT();
  const isUnknown = metCount === 0;

  return (
    <button
      type="button"
      onClick={isUnknown ? undefined : onClick}
      disabled={isUnknown}
      className="w-full text-left"
    >
      <NineSliceBox
        frameUrl={ui('collection_card.webp')}
        slice="120 300 120 300"
        borderWidth="5px 5px 10px 5px"
        imageWidth="20px 50px 20px 50px"
        fill
        style={{ borderImageRepeat: "stretch" }}
        className={[
          "w-full", "h-56.25",
          "p-3",
          "flex flex-col",
          "justify-between",
          className,
        ]
          .filter(Boolean)
          .join(" ")}
      >
        {/* 이미지 영역 */}
        <div className="flex-1 flex items-center justify-center">
          <img
            src={isUnknown ? unknownFoxUrl : imgUrl}
            alt={isUnknown ? "unknown fox" : name}
            className="
              min-w-28 w-[78%] max-h-full
              object-contain
              pointer-events-none
              select-none
            "
            style={{ imageRendering: "pixelated" }}
          />
        </div>

        {/* 텍스트 영역 */}
        <div className="flex flex-col mt-2 gap-3.5 text-center">
          <div className="text-[15px] font-black text-[#3B2A1A]">
            <FitText
              full={isUnknown ? t.collection.unknownName : name}
              short={isUnknown ? t.collection.unknownNameShort : shortName}
            />
          </div>

          <div className="text-xs font-bold text-[#3B2A1A]/80">
            {isUnknown ? (
              t.collection.undiscovered
            ) : (
              <FitText
                full={t.collection.metCount(metCount)}
                short={t.collection.metCountShort(metCount)}
              />
            )}
          </div>
        </div>
      </NineSliceBox>
    </button>
  );
}
