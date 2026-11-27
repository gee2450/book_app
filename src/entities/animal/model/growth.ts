import type { Stage } from "./types";

/**
 * #### 성장 기준 (누적 먹이 횟수)
 * 먹이는 하루 1회만 카운트되므로 사실상 "일 수"와 같다.
 * 습관 형성 연구(중앙값 약 59~66일)를 참고해 한 마리를 50회 안에 키우도록 설정.
 */
export const STAGE_FEED_THRESHOLDS = {
  2: 3,
  3: 10,
  /** 직업(favoriteGenre) 결정 */
  4: 25,
  5: 40,
} as const satisfies Record<Exclude<Stage, 1>, number>;

/** 이 횟수에 도달하면 엔딩 */
export const COMPLETE_FEED_CNT = 50;

/** 직업이 결정되는 단계 */
export const JOB_DECIDED_STAGE: Stage = 4;

const STAGES_DESC = [5, 4, 3, 2] as const;

/** feedCnt에 맞는 단계. 이미 더 높은 단계라면 낮추지 않는다. */
export function calcStageByFeedCnt(feedCnt: number, currentStage: Stage): Stage {
  const reached = STAGES_DESC.find((s) => feedCnt >= STAGE_FEED_THRESHOLDS[s]) ?? 1;
  return Math.max(reached, currentStage) as Stage;
}

/**
 * 엔딩 조건: 최종 단계에 도달했고 먹이 횟수를 채웠을 것.
 * 정상 흐름에선 50회 시점에 항상 5단계이므로 feedCnt만 보는 것과 같지만,
 * 기준 변경 전부터 키우던 동물(예: 3단계인데 feedCnt 52)이 홈 진입만으로
 * 직업 없이 엔딩에 가지 않고, 다음 먹이 때 단계·직업을 갱신한 뒤 엔딩으로 가게 한다.
 */
export function checkIsCompleted(feedCnt: number, stage: Stage): boolean {
  return stage === 5 && feedCnt >= COMPLETE_FEED_CNT;
}

/**
 * 다음 목표(성장 or 엔딩)까지 남은 먹이 횟수.
 * 기준을 이미 넘긴 경우(기준 변경 전 데이터) 다음 먹이에 바로 반영되므로 최소 1.
 */
export function getRemainingFeedCnt(feedCnt: number, stage: Stage) {
  const isFinalStage = stage === 5;
  const target = isFinalStage
    ? COMPLETE_FEED_CNT
    : STAGE_FEED_THRESHOLDS[(stage + 1) as Exclude<Stage, 1>];

  return {
    kind: isFinalStage ? ("ending" as const) : ("growth" as const),
    remaining: Math.max(1, target - feedCnt),
  };
}
