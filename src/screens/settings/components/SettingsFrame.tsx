import React from "react";
import { PaperTexture } from "@/shared";

type Props = {
  children: React.ReactNode;
};

export default function SettingsFrame({ children }: Props) {
  return (
    <div className="relative flex-1 min-h-0 w-full bg-[#F5DCD9]">
      <PaperTexture opacity={0.5} />

      {/* 위 여백·묶음 간격은 화면 높이에 따라 줄어든다 (index.css) */}
      <div className="settings-frame-scroll relative z-10 h-full overflow-y-auto px-6 pb-6">
        <div className="settings-frame-list w-full max-w-105 mx-auto flex flex-col">{children}</div>
      </div>
    </div>
  );
}
