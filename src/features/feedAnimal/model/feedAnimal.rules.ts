import type { CurrentAnimalRow } from "@/shared/infra/db/appDb";
import { diffReadingDays, type ReadingDate } from "@/shared/lib/readingDate";
import {
  calcStageByFeedCnt,
  checkIsCompleted,
  JOB_DECIDED_STAGE,
} from "@/entities/animal/model/growth";

export function calcNextGrowthState(
  current: CurrentAnimalRow,
  nextFeedCnt: number
) {
  const nextStage = calcStageByFeedCnt(nextFeedCnt, current.stage);
  const isCompleted = checkIsCompleted(nextFeedCnt, nextStage);

  return {
    nextStage,
    isCompleted,
    // 기준 변경 전 데이터는 3→5처럼 단계를 건너뛸 수 있으므로 "4단계 이상 진입"으로 판단
    shouldSetFavoriteGenre:
      current.stage < JOB_DECIDED_STAGE && nextStage >= JOB_DECIDED_STAGE,
  };
}

/**
 * 새 기록을 남긴 뒤의 연속 기록 상태 (모두 독서 날짜 기준).
 * - 마지막 먹이 날짜와 같은 날이거나 그 이전 날짜(하루 시작 시간을 늦춘 경우 등)면 그대로
 * - 바로 다음 날이면 연속 유지
 * - 하루 이상 건너뛰었으면 오늘부터 다시 시작
 */
export function calcNextStreak(
  current: Pick<CurrentAnimalRow, "lastFeedDate" | "streakStartDate">,
  readingDate: ReadingDate,
): Pick<CurrentAnimalRow, "lastFeedDate" | "streakStartDate"> {
  const { lastFeedDate, streakStartDate } = current;

  if (lastFeedDate && streakStartDate) {
    const diff = diffReadingDays(readingDate, lastFeedDate);

    if (diff <= 0) {
      return { lastFeedDate, streakStartDate };
    }

    if (diff === 1) {
      return { lastFeedDate: readingDate, streakStartDate };
    }
  }

  return { lastFeedDate: readingDate, streakStartDate: readingDate };
}
