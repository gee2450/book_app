import React from "react";
import { ui } from "@/assets/images";
import { PaperTexture } from "@/shared";


type FeedFrameProps = {
  children: React.ReactNode;
  className?: string;
};

function FeedFrame({ children, className }: FeedFrameProps) {
  return (
    <div
      className={[
        "relative",
        "w-full h-full",
        "flex flex-col",
        "pt-2 px-5", 
        "bg-[#F5DCD9]", 
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <PaperTexture />

      {/* 🎀 상단 커튼 */}
      <img
        src={ui("curtain.webp")}
        alt=""
        className="absolute top-0 left-0 w-full pointer-events-none z-10"
        style={{ imageRendering: "pixelated" }}
      />

      {/* 🧱 하단 장식 */}
      <img
        src={ui("feed_bottom.webp")}
        alt=""
        className="absolute bottom-0 left-0 w-full pointer-events-none z-10"
        style={{ imageRendering: "pixelated" }}
      />

      <div className="relative z-20 flex flex-col h-full gap-1 mb-5 w-full">
        {children}
      </div>
    </div>
  );
}

export default FeedFrame;
