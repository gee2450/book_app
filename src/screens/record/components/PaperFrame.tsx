import React from "react";
import { PaperTexture } from "@/shared";


type Props = {
  children: React.ReactNode;
  className?: string;
};

function PaperFrame({ children, className }: Props) {
  return (
    <div
      className={[
        "relative",
        "w-full h-full min-h-0",
        "flex flex-col",
        "bg-[#F5DCD9]", 
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <PaperTexture opacity={0.5} />

      <div className="relative z-20 flex flex-col min-h-0 h-full gap-1 mb-5 w-full">
        {children}
      </div>
    </div>
  );
}

export default PaperFrame;
