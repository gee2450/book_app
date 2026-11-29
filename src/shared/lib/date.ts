import { differenceInCalendarDays, format, isSameDay } from "date-fns";
import { getLocale } from "@/shared/i18n";
import { getAppNow } from "./appDate";

type DateInput = string | Date;

export function formatDisplayDate(
  dateStr: string,
  locale: string = getLocale()
): string {
  return new Intl.DateTimeFormat(locale, {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(dateStr));
}

/** 로컬 시간대 기준 YYYY-MM-DD */
export function formatDate(date: DateInput): string {
  return format(new Date(date), "yyyy-MM-dd");
}

/**
 * 두 시각이 "사용자 로컬 시간대 기준" 같은 날인지.
 * ISO 문자열을 slice(0, 10) 하면 UTC 날짜가 나와서
 * 한국(UTC+9)에서는 오전 9시 이전 기록이 전날로 계산되는 문제가 있었음.
 */
export function isSameLocalDay(
  a: DateInput | null | undefined,
  b: DateInput | null | undefined
): boolean {
  if (!a || !b) return false;
  return isSameDay(new Date(a), new Date(b));
}

/** target이 today 기준으로 오늘(0일 차)인지 어제(1일 차)인지 */
export function isTodayOrYesterday(
  targetIso: string | null | undefined,
  now: Date = getAppNow()
): boolean {
  if (!targetIso) return false;

  const diff = differenceInCalendarDays(now, new Date(targetIso));
  return diff === 0 || diff === 1;
}

export function getStreakDays(
  lastFeedAt: string | null | undefined,
  streakStartedAt: string | null | undefined,
  now: Date = getAppNow()
): number {
  if (!lastFeedAt || !streakStartedAt) return 0;
  if (!isTodayOrYesterday(lastFeedAt, now)) return 0;

  return differenceInCalendarDays(new Date(lastFeedAt), new Date(streakStartedAt)) + 1;
}
