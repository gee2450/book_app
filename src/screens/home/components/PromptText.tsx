import { ui } from "@/assets/images";
import { FrameBox } from "@/screens/components";

/** 이 길이를 넘으면 긴 문구용 스타일 (기본 문구는 모두 30자 이하) */
const LONG_TEXT_LENGTH = 30;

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
        {/*
          두 줄일 때: 단어 단위로 끊고(break-keep) 줄 길이를 고르게(text-balance).
          긴 이름(최대 10자)이 들어가 아주 길어진 문구만 글자를 살짝 줄이고 글자 단위 줄바꿈을 허용해
          가장 좁은 화면(320px)에서도 두 줄을 넘지 않게 한다.
        */}
        <span
          className={[
            "relative z-20 block text-balance leading-[1.2]",
            text.length > LONG_TEXT_LENGTH
              ? "home-prompt-text-long"
              : "home-prompt-text break-keep",
          ].join(" ")}
        >
          {text}
        </span>
      </FrameBox>
    </div>
  );
}