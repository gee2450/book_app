import { genreLabel, type BookDetailInfo } from "@/entities/book/model";
import { JourneyTitle } from "../../components";
import { useT } from "@/shared/i18n";

type Props = {
  jobLabel: string;
  animalName: string | null;
  startedAt: string;
  endedAt: string;
  totalRecordCnt: number;
  book?: BookDetailInfo | null;
};

export default function JourneyHeader({ totalRecordCnt, book, ...titleProps }: Props) {
  const t = useT();
  /** "이 책을 N번 기록했어요" / "총 N번 기록했어요" (숫자만 굵게) */
  const bookRecorded = (n: number, total = false) => {
    const parts = total ? t.collection.totalRecorded(n) : t.collection.bookRecorded(n);
    return (
      <>
        {parts.before}
        <span className="font-extrabold">{parts.count}</span>
        {parts.after}
      </>
    );
  };
  return (
    <JourneyTitle {...titleProps}>
      {book ? (
        <div className="mt-2 flex flex-col items-center">
          <span className="font-bold text-center wrap-break-word">
            {book.title}
            <span className="ml-2 text-sm font-normal text-black/60">{genreLabel(book.genre)}</span>
          </span>
          <span className="text-black/70">
            {bookRecorded(book.recordCount)}
          </span>
        </div>
      ) : (
        <span className="mt-1 text-black/70">
          {bookRecorded(totalRecordCnt, true)}
        </span>
      )}
    </JourneyTitle>
  );
}
