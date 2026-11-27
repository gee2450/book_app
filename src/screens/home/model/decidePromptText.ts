import { differenceInCalendarDays, format } from "date-fns";
import { josa } from "es-hangul";

import type { CurrentAnimal } from "@/entities/animal/model/types";
import { getRemainingFeedCnt, JOB_DECIDED_STAGE } from "@/entities/animal/model/growth";
import { GENRE } from "@/entities/book/model/types";
import { getStreakDays, isSameLocalDay } from "@/shared/lib/date";
import type { FeedEvent } from "@/features/feedAnimal/model/feedEvent.store";

import {
  ABSENCE_MESSAGES,
  ABSENCE_MIN_DAYS,
  ALMOST_GROWN_MESSAGES,
  BONUS_CHANCE_DENOMINATOR,
  DEFAULT_MESSAGE,
  EGG_MESSAGES,
  ENDING_SOON_REMAINING,
  FED_TODAY_MESSAGES,
  JOB_MESSAGES,
  JUST_FED_MESSAGES,
  LONG_MEMO_LENGTH,
  NO_NAME_MESSAGE,
  STAGE_MESSAGES,
  STREAK_MILESTONE_MESSAGES,
  TIME_OF_DAY_MESSAGES,
  type TimeOfDay,
} from "./promptMessages";

export type PromptContext = {
  animal: CurrentAnimal;
  todayRecordCount: number;
  /** 항상 getAppNow() 값을 넘긴다 (DEV 날짜 이동과 맞추기 위해) */
  now: Date;
  feedEvent?: FeedEvent | null;
};

type JosaOption = Parameters<typeof josa>[1];

/** `{name}` / `{name|이/가}` 자리를 이름(+조사)으로 채운다 */
export function fillName(template: string, name: string): string {
  return template.replace(/\{name(?:\|([^}]+))?\}/g, (_, particle?: string) =>
    particle ? josa(name, particle as JosaOption) : name,
  );
}

/** 문자열 → 32bit 해시 (FNV-1a). 같은 입력이면 항상 같은 값. */
function hashString(input: string): number {
  let hash = 0x811c9dc5;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return hash >>> 0;
}

function pickBySeed<T>(list: readonly T[], seed: string): T {
  return list[hashString(seed) % list.length];
}

export function getTimeOfDay(now: Date): TimeOfDay {
  const h = now.getHours();
  if (h >= 5 && h < 11) return "morning";
  if (h >= 11 && h < 17) return "day";
  if (h >= 17 && h < 22) return "evening";
  return "night";
}

/** 우선순위 순으로 처음 해당되는 상황의 문구를 고른다 */
export function decidePromptText(ctx: PromptContext): string {
  const { animal, todayRecordCount, now, feedEvent } = ctx;
  const name = (animal.name ?? "").trim();

  // 1. 이름 없음
  if (!name) return NO_NAME_MESSAGE;

  // 같은 날 · 같은 동물 · 같은 상황이면 같은 문구
  const dayKey = format(now, "yyyy-MM-dd");
  const pick = (situation: string, list: readonly string[]) =>
    fillName(pickBySeed(list, `${dayKey}:${animal.id}:${situation}`), name);

  const fedToday = todayRecordCount > 0 || isSameLocalDay(animal.lastFeedAt, now);
  const { kind, remaining } = getRemainingFeedCnt(animal.feedCnt, animal.stage);

  // 2. 방금 먹음 (아직 알이면 여우가 말하지 않으므로 알 문구로)
  if (feedEvent && animal.stage > 1) {
    return fillName(decideJustFed(feedEvent, animal), name);
  }

  // 3. 알 단계
  if (animal.stage === 1) {
    if (fedToday) return pick("egg:fedToday", EGG_MESSAGES.fedToday);
    if (animal.feedCnt === 0) return pick("egg:first", EGG_MESSAGES.first);
    if (remaining === 1) return pick("egg:hatch", EGG_MESSAGES.aboutToHatch);
    return pick("egg:growing", EGG_MESSAGES.growing);
  }

  const timeOfDay = getTimeOfDay(now);

  // 4. 오늘 이미 먹음
  if (fedToday) {
    if (timeOfDay === "night") return pick("fed:night", FED_TODAY_MESSAGES.night);
    if (todayRecordCount >= 3) return pick("fed:many", FED_TODAY_MESSAGES.many);
    if (todayRecordCount === 2) return pick("fed:twice", FED_TODAY_MESSAGES.twice);
    return pick("fed:once", FED_TODAY_MESSAGES.once);
  }

  // 5. 오랜만에 옴 (달력 날짜 기준)
  if (animal.lastFeedAt) {
    const days = differenceInCalendarDays(now, new Date(animal.lastFeedAt));
    if (days >= ABSENCE_MIN_DAYS) {
      if (days >= 14) return pick("absence:long", ABSENCE_MESSAGES.long);
      if (days >= 7) return pick("absence:week", ABSENCE_MESSAGES.aWeek);
      if (days >= 3) return pick("absence:few", ABSENCE_MESSAGES.fewDays);
      return pick("absence:yesterday", ABSENCE_MESSAGES.skippedYesterday);
    }
  }

  // 6. 성장 직전
  if (kind === "growth" && remaining === 1) {
    return pick("almost:stage", ALMOST_GROWN_MESSAGES.nextStage);
  }
  if (kind === "ending" && remaining <= ENDING_SOON_REMAINING) {
    return remaining === 1
      ? pick("almost:endingLast", ALMOST_GROWN_MESSAGES.endingLast)
      : pick("almost:endingSoon", ALMOST_GROWN_MESSAGES.endingSoon);
  }

  // 7. 연속 기록 기념일 (어제까지 연속 N-1일 → 오늘 먹으면 N일째)
  const streak = getStreakDays(animal.lastFeedAt, animal.streakStartedAt, now);
  const milestone = streak > 0 ? STREAK_MILESTONE_MESSAGES[streak + 1] : undefined;
  if (milestone) return fillName(milestone, name);

  // 8. 평소: 시간대 + 단계(직업) 문구를 합친 목록. 시간대가 바뀌기 전까지 하루 동안 유지.
  const pool = [DEFAULT_MESSAGE, ...TIME_OF_DAY_MESSAGES[timeOfDay], ...getStageMessages(animal)];
  return pick(`normal:${timeOfDay}`, pool);
}

function getStageMessages(animal: CurrentAnimal): string[] {
  if (animal.stage === 2 || animal.stage === 3) return STAGE_MESSAGES[animal.stage];
  if (animal.stage >= JOB_DECIDED_STAGE) {
    return JOB_MESSAGES[animal.favoriteGenre ?? GENRE.Unknown];
  }
  return [];
}

/** 방금 먹은 직후 문구. 이벤트 시각을 시드로 써서 먹일 때마다 새로 고른다. */
function decideJustFed(event: FeedEvent, animal: CurrentAnimal): string {
  const seed = (key: string) => `${event.at}:${animal.id}:${key}`;

  if (event.stageChanged) return pickBySeed(JUST_FED_MESSAGES.grew, seed("grew"));
  if (!event.countedAsFeed) return pickBySeed(JUST_FED_MESSAGES.alreadyFull, seed("full"));

  const bonuses: string[] = [];
  if (event.memoLength >= LONG_MEMO_LENGTH) {
    bonuses.push(JUST_FED_MESSAGES.bonus.longMemo);
  }
  if (
    animal.stage >= JOB_DECIDED_STAGE &&
    animal.favoriteGenre &&
    animal.favoriteGenre !== GENRE.Unknown &&
    event.genre === animal.favoriteGenre
  ) {
    bonuses.push(JUST_FED_MESSAGES.bonus.favoriteGenre);
  }

  if (bonuses.length > 0 && hashString(seed("bonus")) % BONUS_CHANCE_DENOMINATOR === 0) {
    return pickBySeed(bonuses, seed("bonusPick"));
  }

  return pickBySeed(JUST_FED_MESSAGES.emotion[event.emotionId], seed("emotion"));
}
