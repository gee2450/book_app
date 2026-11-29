import { ui } from "@/assets/images";
import { formatDate } from "@/shared/lib/date";
import { genreLabel, type BookDetailInfo } from "@/entities/book/model";

type Props = {
  jobLabel: string;
  animalName: string | null;
  startedAt: string;
  endedAt: string;
  totalRecordCnt: number;
  book?: BookDetailInfo | null;
};

export default function JourneyHeader({
  jobLabel,
  animalName,
  startedAt,
  endedAt,
  totalRecordCnt,
  book,
}: Props) {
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
        <div className="flex items-center gap-2">
          <img alt="divider_left" src={ui("divider_half.webp")} className="w-10 pointer-events-none" />
          <span>{animalName}</span>
          <img alt="divider_right" src={ui("divider_half.webp")} className="w-10 pointer-events-none scale-x-[-1]" />
        </div>
        <span>{formatDate(startedAt)} ~ {formatDate(endedAt)}</span>
        {book ? (
          <div className="mt-2 flex flex-col items-center">
            <span className="font-bold text-center wrap-break-word">
              {book.title}
              <span className="ml-2 text-sm font-normal text-black/60">{genreLabel[book.genre]}</span>
            </span>
            <span className="text-black/70">
              이 책을 <span className="font-extrabold">{book.recordCount}</span>번 먹었어요
            </span>
          </div>
        ) : (
          <span className="mt-1 text-black/70">
            총 <span className="font-extrabold">{totalRecordCnt}</span>번 먹었어요
          </span>
        )}
      </div>
    </div>
  );
}
