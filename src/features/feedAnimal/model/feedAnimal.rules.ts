import type { CurrentAnimalRow } from "@/shared/infra/db/appDb";
import { isTodayOrYesterday } from "@/shared/lib/date";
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

export function calcNextStreakStartedAt(
  current: CurrentAnimalRow,
  recordDate: string
): string {
  if (!isTodayOrYesterday(current.lastFeedAt)) {
    return recordDate;
  }

  if (!current.streakStartedAt) {
    return recordDate;
  }

  return current.streakStartedAt;
}
