import { ui } from "@/assets/images";
import { FrameBox } from "@/screens/components";

type PromptTextProps = {
  text: string;
  className?: string;
};

export default function PromptText({ text, className }: PromptTextProps) {
  return (
    <div className="relative inline-block">
      {/* background mask */}
      <div
        className="absolute inset-0 m-[0.29rem] rounded-md bg-white/40"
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
      />

      <FrameBox
        className={[
          "relative z-10",
          "flex flex-col gap-1",
          "text-center",
          "text-md",
          "leading-none",
          className,
        ]
          .filter(Boolean)
          .join(" ")}
      >
        <span className="relative z-20">{text}</span>
      </FrameBox>
    </div>
  );
}