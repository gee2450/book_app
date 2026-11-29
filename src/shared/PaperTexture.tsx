import { ui } from "@/assets/images";

type Props = {
  /** 질감 진하기 (기본 0.35) */
  opacity?: number;
};

/**
 * 종이 질감 레이어.
 * 부모를 꽉 채우는 absolute 레이어라, 부모에 relative(또는 fixed 등)와 배경색을 주고
 * 내용은 relative z-10 이상으로 이 위에 올린다.
 */
export default function PaperTexture({ opacity = 0.35 }: Props) {
  return (
    <div
      aria-hidden
      className="absolute inset-0 pointer-events-none"
      style={{
        backgroundImage: `url(${ui("paper.webp")})`,
        backgroundRepeat: "repeat",
        opacity,
      }}
    />
  );
}
