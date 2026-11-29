import type { ReactNode } from "react";
import { ui } from "@/assets/images";
import { formatDate } from "@/shared/lib/date";
import DividerText from "./DividerText";

type Props = {
  jobLabel: string;
  animalName: string | null;
  startedAt: string;
  endedAt: string;
  children?: ReactNode;
};

export default function JourneyTitle({ jobLabel, animalName, startedAt, endedAt, children }: Props) {
  return (
    <div className="shrink-0 w-full flex flex-col items-center gap-2">
      <img
        src={ui("divider.webp")}
        alt="divider"
        className="w-[70%] pointer-events-none"
        style={{ imageRendering: "pixelated" }}
      />
      <div className="flex flex-col w-full items-center">
        <span className="text-lg font-bold">{jobLabel}</span>
        <DividerText>{animalName}</DividerText>
        <span>{formatDate(startedAt)} ~ {formatDate(endedAt)}</span>
        {children}
      </div>
    </div>
  );
}
