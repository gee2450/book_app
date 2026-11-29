import { genreLabel, type BookDetailInfo } from "@/entities/book/model";
import { JourneyTitle } from "../../components";

type Props = {
  jobLabel: string;
  animalName: string | null;
  startedAt: string;
  endedAt: string;
  totalRecordCnt: number;
  book?: BookDetailInfo | null;
};

export default function JourneyHeader({ totalRecordCnt, book, ...titleProps }: Props) {
  return (
    <JourneyTitle {...titleProps}>
      {book ? (
        <div className="mt-2 flex flex-col items-center">
          <span className="font-bold text-center wrap-break-word">
            {book.title}
            <span className="ml-2 text-sm font-normal text-black/60">{genreLabel[book.genre]}</span>
          </span>
          <span className="text-black/70">
            이 책을 <span className="font-extrabold">{book.recordCount}</span>번 기록했어요
          </span>
        </div>
      ) : (
        <span className="mt-1 text-black/70">
          총 <span className="font-extrabold">{totalRecordCnt}</span>번 기록했어요
        </span>
      )}
    </JourneyTitle>
  );
}
