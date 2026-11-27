import { useEffect, useState } from "react";
import { create } from "zustand";
import type { EmotionId } from "@/entities/emotion/model/types";
import type { Genre } from "@/entities/book/model/types";

/** 먹이주기 직후 홈 말풍선에 쓰는 정보 */
export type FeedEvent = {
  emotionId: EmotionId;
  memoLength: number;
  genre: Genre;
  /** 이번 기록으로 feedCnt가 실제로 올랐는지 (하루 두 번째 기록이면 false) */
  countedAsFeed: boolean;
  /** 성장 화면(/growth)을 거쳐 왔는지 */
  stageChanged: boolean;
  /** ISO 시각. 먹일 때마다 문구를 새로 고르는 시드로도 쓴다. */
  at: string;
};

type FeedEventStore = {
  event: FeedEvent | null;
  setEvent: (event: FeedEvent) => void;
  clearEvent: (at?: string) => void;
};

export const useFeedEventStore = create<FeedEventStore>((set, get) => ({
  event: null,
  setEvent: (event) => set({ event }),
  /** at을 주면 그 이벤트일 때만 지운다 (그 사이 새로 들어온 이벤트 보호) */
  clearEvent: (at) => {
    if (at && get().event?.at !== at) return;
    set({ event: null });
  },
}));

/**
 * 화면에 들어올 때 이벤트를 한 번 붙잡아 두고, 화면을 떠날 때 스토어에서 지운다.
 * - 처음 렌더에서 state로 복사하므로 StrictMode의 effect 재실행(cleanup → setup)으로
 *   스토어가 비워져도 화면의 메시지는 그대로 유지된다.
 * - 다시 들어오면 스토어가 비어 있어 평소 메시지가 나온다.
 */
export function useConsumeFeedEvent(): FeedEvent | null {
  const [event] = useState(() => useFeedEventStore.getState().event);

  useEffect(() => {
    if (!event) return;
    return () => useFeedEventStore.getState().clearEvent(event.at);
  }, [event]);

  return event;
}
