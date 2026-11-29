import type { ReactNode } from "react";
import { ui } from "@/assets/images";

type Props = {
  children: ReactNode;
};

/** 양옆에 divider_half 장식이 붙은 한 줄 글자 */
export default function DividerText({ children }: Props) {
  return (
    <div className="flex items-center gap-2">
      <img alt="" src={ui("divider_half.webp")} className="w-10 pointer-events-none" />
      <span>{children}</span>
      <img alt="" src={ui("divider_half.webp")} className="w-10 pointer-events-none scale-x-[-1]" />
    </div>
  );
}
