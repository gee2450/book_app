import type { ReactNode } from "react";
import NineSliceBox from "@/shared/NineSliceBox";
import { ui } from "@/assets/images";

type CharacterFrameProps = {
  children: ReactNode;
  height?: number;
  /**
   * 높이를 지정하지 않았을 때(flex-1) 줄어들 수 있는 최소 높이(px).
   * 공간이 부족하면 이 영역이 가장 먼저 줄어든다.
   */
  minHeight?: number;
  className?: string;
  backgroundUrl?: string;
  bottomSlot?: ReactNode;
};

function CharacterFrame({
  children,
  height,
  minHeight = 200,
  className,
  backgroundUrl = ui("background.webp"),
  bottomSlot,
}: CharacterFrameProps) {
  return (
    <div
      className={[
        "flex flex-col items-center mt-2",
        bottomSlot ? "mb-5" : "mb-1",
        height ? "" : "flex-1",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      style={height ? { height } : { minHeight }}
      data-shrinkable={height ? undefined : true}
    >
      <div className="relative w-full h-full flex flex-col items-center justify-center">
        <div className="relative w-full h-full">
          {/* inner mask 적용 영역 */}
          <div
            className="absolute inset-0 m-1 rounded-xl overflow-hidden"
            style={{
              WebkitMaskImage: `url(${ui("inner_mask.webp")})`,
              WebkitMaskRepeat: "no-repeat",
              WebkitMaskSize: "100% 100%",
              WebkitMaskPosition: "center",

              maskImage: `url(${ui("inner_mask.webp")})`,
              maskRepeat: "no-repeat",
              maskSize: "100% 100%",
              maskPosition: "center",
            }}
          >
            {/* background */}
            <img
              src={backgroundUrl}
              alt="background"
              className="absolute inset-0 w-full h-full object-cover object-[center_bottom]"
              draggable={false}
            />

            {/* content */}
            <div className="relative w-full h-full">
              {children}
            </div>
          </div>

          {/* frame */}
          <NineSliceBox
            frameUrl={ui("frame.webp")}
            slice="80"
            borderWidth="5px"
            imageWidth="24px"
            fill={false}
            className="absolute inset-0 z-10"
          />

          {/* bottom slot */}
          {bottomSlot && (
            <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 z-20">
              {bottomSlot}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default CharacterFrame;