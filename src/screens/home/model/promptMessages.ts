/**
 * #### 홈 말풍선 규칙
 * 문구 자체는 번역 파일(shared/i18n/messages)의 `prompt`에 있다.
 */

export type TimeOfDay = "morning" | "day" | "evening" | "night";

/** 보너스 문구 조건 */
export const LONG_MEMO_LENGTH = 30;
/** 보너스 문구가 감정 문구 대신 나올 확률 (약 1/3) */
export const BONUS_CHANCE_DENOMINATOR = 3;

/** 오랜만에 옴 문구를 보여줄 최소 날 수 */
export const ABSENCE_MIN_DAYS = 2;

/** 엔딩 직전 문구를 보여줄 남은 횟수 */
export const ENDING_SOON_REMAINING = 3;
