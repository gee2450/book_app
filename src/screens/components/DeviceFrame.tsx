import React from "react";
import NineSliceBox from "@/shared/NineSliceBox";
import { ui } from "@/assets/images";

type HomeFrameProps = {
  children: React.ReactNode;
  className?: string;
  onDevModeClick?: () => void;
};

/**
 * 하단 장식 두께는 화면 높이에 따라 110px → 80px로 줄어든다 (index.css의 --home-frame-bottom).
 * 장식 그림이 찌그러지지 않도록 border-image-width도 같은 비율(70:110)로 함께 줄인다.
 */
const FRAME_BOTTOM = "var(--home-frame-bottom)";
const FRAME_SIDE_IMAGE = "calc(var(--home-frame-bottom) * 7 / 11)";

function HomeFrame({
  children,
  className,
  onDevModeClick,
}: HomeFrameProps) {
  return (
    <div className="home-frame-wrap relative h-full">
      <NineSliceBox
        id="home-frame"
        frameUrl={ui("home.webp")}
        slice="70 70 110 70"
        borderWidth={`20px 20px ${FRAME_BOTTOM} 20px`}
        imageWidth={`${FRAME_SIDE_IMAGE} ${FRAME_SIDE_IMAGE} ${FRAME_BOTTOM} ${FRAME_SIDE_IMAGE}`}
        fill
        className={[
          "h-full",
          "flex flex-col p-2.5 pb-0",
          "bg-[#F8EAD8]",
          className,
        ]
          .filter(Boolean)
          .join(" ")}
      >
        {/* 공간이 모자라면 장식은 그대로 두고 안쪽만 세로로 스크롤된다 */}
        <div id="home-frame-content" className="flex flex-1 min-h-0 flex-col overflow-y-auto">
          {children}
        </div>
      </NineSliceBox>

      {onDevModeClick && (
        <button
          type="button"
          onClick={onDevModeClick}
          className="home-dev-button absolute inset-x-0 bottom-0
            flex z-10
            items-center justify-center
            text-sm font-semibold
            tracking-wide
            text-[#584036]
            transition-opacity
            hover:opacity-70
            active:opacity-50"
        >
          ✦ DEV MODE ✦
        </button>
      )}
    </div>
  );
}

export default HomeFrame;
