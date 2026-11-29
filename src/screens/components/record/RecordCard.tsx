import NineSliceBox from "@/shared/NineSliceBox";
import EmotionIcon from "@/entities/emotion/ui/emotionIcon";
import { genreLabel } from "@/entities/book/model";
import type { RecordListItemModel } from "@/entities/record/model/types";
import { ui } from "@/assets/images";
import { formatDisplayDate } from "@/shared/lib/date";
import { useT } from "@/shared/i18n";

type Props = {
  item: RecordListItemModel;
};

/** 기록 카드: 책 제목 + 장르 + 날짜 + 메모 */
export default function RecordCard({ item }: Props) {
  const t = useT();
  return (
    <button type="button" className="w-full text-left active:scale-[0.99]">
      <NineSliceBox
        frameUrl={ui("record_card.webp")}
        slice="110 100 150 100"
        borderWidth="15px"
        imageWidth="30px"
        className="w-full"
      >
        <div className="flex gap-4 p-1">
          <div className="shrink-0 w-10 h-10 flex items-center justify-center overflow-hidden">
            <EmotionIcon emotionId={item.emotionId} size={40} />
          </div>

          <div className="min-w-0 flex-1">
            <div className="font-extrabold text-[18px] leading-snug line-clamp-2">
              {item.bookInfo.title}
            </div>

            <div className="mt-1 flex items-center justify-between text-sm text-black/60">
              <span className="truncate">{genreLabel(item.bookInfo.genre)}</span>
              <span className="shrink-0">{formatDisplayDate(item.readingDate)}</span>
            </div>

            {item.memo ? (
              <div className="mt-3 text-[15px] text-black/70 line-clamp-2">{item.memo}</div>
            ) : (
              <div className="mt-3 text-[15px] text-black/30">{t.common.noMemo}</div>
            )}
          </div>
        </div>
      </NineSliceBox>
    </button>
  );
}
