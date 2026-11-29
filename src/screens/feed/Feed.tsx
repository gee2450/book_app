import { TopBar, EmotionPicker } from "@/shared";
import { MemoPanel, FeedButton, ReadBookCover } from "../components";
import { useNavigate } from "react-router";
import { BookSelectButton, HintBox, FeedFrame } from "./components";
import { useState } from "react";
import type { EmotionId } from "@/entities/emotion/model/types";
import { Popup } from "./popup";
import type { BookInfo, DraftBook } from "@/entities/book/model/types";
import { genreLabel } from "@/entities/book/model";
import { useFeedAnimal } from "@/features/feedAnimal/hooks/useFeedAnimal";
import { ui } from "@/assets/images";
import { nowIso } from "@/shared/lib/appDate";
import { useFeedEventStore } from "@/features/feedAnimal/model/feedEvent.store";
import { useGoBack } from "@/shared/lib/useGoBack";
import { useT } from "@/shared/i18n";

const FeedScreen = () => {
  const t = useT();
  const navigate = useNavigate();
  const goBack = useGoBack("/home");
  const [book, setBook] = useState<BookInfo | DraftBook>();
  const [open, setOpen] = useState(false);

  const [memo, setMemo] = useState("");
  const [emotion, setEmotion] = useState<EmotionId | null>(null);

  const canFeed = !!book && emotion !== null;

  function isDraftBook(b: DraftBook | BookInfo): b is DraftBook {
    return (b as DraftBook).isDraft === true;
  }

  const { mutateAsync: feed, isPending } = useFeedAnimal();
  const setFeedEvent = useFeedEventStore((s) => s.setEvent);

  const handleFeed = async () => {
    if (!book || emotion === null || isPending) return;

    const common = {
      emotionId: emotion,
      memo: memo.trim() ? memo.trim() : null,
    };

    let res;
    try {
      res = await feed(
        isDraftBook(book)
          ? {
            ...common,
            newBook: {
              title: book.title,
              author: book.author ?? null,
              genre: book.genre,
              img: book.image ?? null,
              memo: book.memo ?? null,
            },
          }
          : { ...common, bookId: book.id },
      );
    } catch (e) {
      console.error("feed failed", e);
      window.alert(t.feed.saveFailed);
      return;
    }

    const { prevAnimal, currentAnimal: nextAnimal } = res;

    if (nextAnimal.isCompleted) {
      navigate("/ending", { replace: true });
      return;
    }

    const stageChanged = prevAnimal.stage !== nextAnimal.stage;

    // 홈 말풍선의 "방금 먹은 직후" 메시지용 (뒤로가기로는 state를 넘길 수 없어 스토어 사용)
    setFeedEvent({
      emotionId: emotion,
      memoLength: memo.trim().length,
      genre: book.genre,
      countedAsFeed: nextAnimal.feedCnt > prevAnimal.feedCnt,
      stageChanged,
      at: nowIso(),
    });

    if (stageChanged) {
      navigate("/growth", { replace: true, state: { prevAnimal, nextAnimal } });
      return;
    }

    goBack();
  };

  return (
    <>
      <div className="flex h-full w-full flex-col">
        <TopBar title={t.feed.title} onBack={goBack} />
        <FeedFrame className="flex-1 min-h-0">
          <div className="flex-1 min-h-0 overflow-y-auto">
            <div key={book?.id} className="flex flex-col gap-1">
              <HintBox />

              {book ? (
                <div className="flex gap-5">
                  <ReadBookCover image={book.image} onClick={() => setOpen(true)} />
                  <div className="mt-2 flex flex-1 flex-col">
                    <span>{book.title}</span>
                    {book.author && <span>{book.author}</span>}
                    <span>{genreLabel(book.genre)}</span>
                  </div>
                </div>
              ) : (
                <BookSelectButton onClick={() => setOpen(true)} />
              )}

              <img src={ui("divider_simple.webp")} alt="divider" className="w-full" />

              <div className="text-center">{t.feed.question}</div>
              <EmotionPicker value={emotion} onChange={setEmotion} />

              <MemoPanel
                title={t.feed.memoTitle}
                value={memo}
                onChange={setMemo}
              />
            </div>
          </div>

          <FeedButton
            text={t.home.feed}
            disabled={!canFeed}
            onClick={handleFeed}
          />
        </FeedFrame>
      </div>

      <Popup
        open={open}
        onClose={() => setOpen(false)}
        onSelectBook={(b) => setBook(b)}
      />
    </>
  );
};

export default FeedScreen;