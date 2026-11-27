import type { EmotionId } from "@/entities/emotion/model/types";
import type { Genre } from "@/entities/book/model/types";

/**
 * #### 홈 말풍선 문구
 * - `{name}`: 여우 이름
 * - `{name|이/가}`, `{name|은/는}`, `{name|을/를}`, `{name|와/과}`: 이름 + 조사
 * - 말풍선이 좁으므로 모든 문구는 두 줄 안에 들어가게 짧게 쓴다.
 * - 알 단계(1단계)는 여우가 말하지 않고 알의 모습만 묘사한다.
 */

export type TimeOfDay = "morning" | "day" | "evening" | "night";

export const NO_NAME_MESSAGE = "여우에게 이름을 지어주세요";
export const DEFAULT_MESSAGE = "여우에게 밥을 주세요";

/** 2. 방금 먹은 직후 */
export const JUST_FED_MESSAGES = {
  grew: ["{name|이/가} 한 뼘 자랐어요!", "새로운 모습이 마음에 드나 봐요"],
  alreadyFull: [
    "오늘은 이미 배가 불러요. 그래도 이야기는 고마워요!",
    "배는 부르지만 이야기는 언제나 좋대요",
  ],
  emotion: {
    1: ["{name|이/가} 이 책을 정말 좋아하나 봐요", "맛있게 먹고 하트를 뿜고 있어요"],
    2: ["냠냠! {name|이/가} 기분이 좋아 보여요", "꼬리를 살랑살랑 흔들어요"],
    3: ["천천히 꼭꼭 씹어 먹었어요", "{name|이/가} 조용히 이야기를 되새기고 있어요"],
    4: ["조금 어려운 이야기였나 봐요. 그래도 다 먹었어요", "{name|이/가} 곰곰이 생각에 잠겼어요"],
  } satisfies Record<EmotionId, string[]>,
  bonus: {
    longMemo: "남겨준 메모까지 꼼꼼히 읽었어요",
    favoriteGenre: "역시 {name|은/는} 이런 이야기가 제일 좋대요",
  },
};

/** 보너스 문구 조건 */
export const LONG_MEMO_LENGTH = 30;
/** 보너스 문구가 감정 문구 대신 나올 확률 (약 1/3) */
export const BONUS_CHANCE_DENOMINATOR = 3;

/** 3. 알 단계 */
export const EGG_MESSAGES = {
  first: ["알이 따뜻해요. 첫 책을 먹여볼까요?", "알 속에서 작은 소리가 들려요"],
  growing: ["알이 꿈틀거려요", "알이 이야기를 듣고 있는 것 같아요"],
  aboutToHatch: ["알에 작은 금이 갔어요!"],
  fedToday: ["알이 기분 좋게 따뜻해졌어요"],
};

/** 4. 오늘 이미 먹음 (오늘 기록 수 기준) */
export const FED_TODAY_MESSAGES = {
  once: ["오늘도 배불리 먹었어요. 고마워요", "{name|이/가} 배를 두드리며 쉬고 있어요"],
  twice: ["오늘은 이야기를 두 개나 들었어요"],
  many: ["오늘은 여러 권의 책을 읽어주셨네요!", "이야기 부자가 된 기분이래요"],
  night: ["{name|이/가} 오늘 들은 이야기를 꿈꾸며 자요"],
};

/** 5. 오랜만에 옴 (마지막 먹이로부터 지난 달력 날 수) */
export const ABSENCE_MESSAGES = {
  /** 2일 (어제 건너뜀) */
  skippedYesterday: [
    "어제는 바빴나요? 오늘 한 장만 같이 읽어요",
    "{name|이/가} 문 앞에서 기다렸어요",
  ],
  /** 3~6일 */
  fewDays: ["{name|이/가} 반갑게 달려와요!", "며칠 만이에요. 짧은 글 한 줄도 좋아요"],
  /** 7~13일 */
  aWeek: [
    "일주일 만이에요! {name|이/가} 많이 보고 싶어 했어요",
    "다시 와줘서 고마워요. 한 쪽부터 시작해요",
  ],
  /** 14일 이상 */
  long: [
    "오랜만이에요. {name|은/는} 쭉 기다리고 있었어요",
    "괜찮아요, 오늘부터 다시 시작하면 돼요",
  ],
};

export const ABSENCE_MIN_DAYS = 2;

/** 6. 성장 직전 */
export const ALMOST_GROWN_MESSAGES = {
  nextStage: ["다음 이야기를 먹으면 {name|이/가} 자랄 것 같아요!"],
  /** 5단계, 엔딩까지 2~3번 */
  endingSoon: ["{name|이/가} 먼 길을 떠날 준비를 하고 있어요"],
  /** 5단계, 엔딩까지 1번 */
  endingLast: ["{name|이/가} 마지막 이야기를 기다리고 있어요"],
};

/** 엔딩 직전 문구를 보여줄 남은 횟수 */
export const ENDING_SOON_REMAINING = 3;

/** 7. 연속 기록 기념일 (오늘 먹으면 N일째) */
export const STREAK_MILESTONE_MESSAGES: Record<number, string> = {
  3: "오늘 읽으면 3일째예요!",
  7: "오늘 읽으면 일주일 연속이에요!",
  14: "2주째 함께 읽고 있어요. 오늘도 기다릴게요",
  21: "3주째예요. {name|이/가} 오늘도 기대하고 있어요",
  30: "한 달 동안 매일 왔어요! 오늘도 함께해요",
};

/** 8. 평소 - 시간대 문구 */
export const TIME_OF_DAY_MESSAGES: Record<TimeOfDay, string[]> = {
  morning: ["좋은 아침이에요! 오늘은 어떤 책을 읽을까요?", "{name|이/가} 기지개를 켜요"],
  day: ["점심 먹고 몇 쪽 읽어볼까요?", "{name|이/가} 배가 꼬르륵거려요"],
  evening: ["오늘 읽은 이야기 들려줄래요?", "하루 마무리로 한 페이지 어때요?"],
  night: ["자기 전에 한 줄만 읽어줄래요?", "{name|이/가} 졸린 눈으로 기다리고 있어요"],
};

/** 8. 평소 - 단계 문구 (2·3단계) */
export const STAGE_MESSAGES: Record<2 | 3, string[]> = {
  2: ["{name|이/가} 꼬리를 쫓아 빙글빙글 돌아요", "작은 발로 책장을 톡톡 건드려요"],
  3: ["{name|이/가} 책 냄새를 킁킁 맡아요", "요즘 글자가 많은 책이 궁금하대요"],
};

/** 8. 평소 - 4·5단계 직업(favoriteGenre) 문구 */
export const JOB_MESSAGES: Record<Genre, string[]> = {
  Literature: ["{name|이/가} 들은 이야기를 흉내 내고 있어요"],
  HumanitiesSocial: ["{name|이/가} 책장을 가지런히 정리하고 있어요"],
  ScienceTechnology: ["{name|이/가} 밤하늘을 올려다보고 있어요"],
  ArtEssay: ["{name|이/가} 꼬리로 그림을 그리고 있어요"],
  PracticalSelfHelp: ["{name|이/가} 오늘 할 일을 정리하고 있어요"],
  Unknown: ["{name|이/가} 새로운 책을 찾아 두리번거려요"],
};
