import type { FC } from "react";
import NineSliceBox from "@/shared/NineSliceBox";
import { ui } from "@/assets/images";


type Props = {
  children: React.ReactNode;
  onClick?: () => void;
};

const OneLine: FC<Props> = ({ children, onClick }) => {
  return (
    <NineSliceBox
      frameUrl={ui('small_box.webp')}
      slice="100"
      borderWidth="12px 20px 12px 20px"
      fill
      outset="0px"
      className="w-full flex gap-2 cursor-pointer select-none"
      onClick={onClick}
      style={{ imageRendering: "pixelated" }}
    >
      {children}
    </NineSliceBox>
  );
};

export default OneLine;
