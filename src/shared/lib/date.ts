import { format, parseISO } from "date-fns";
import { getLocale } from "@/shared/i18n";
import { diffReadingDays, getTodayReadingDate, type ReadingDate } from "./readingDate";

type DateInput = string | Date;

/** "YYYY-MM-DD"를 new Date()로 읽으면 UTC 자정이라 서쪽 시간대에서 하루 밀리므로 parseISO로 읽는다 */
export function formatDisplayDate(
  date: DateInput,
  locale: string = getLocale()
): string {
  return new Intl.DateTimeFormat(locale, {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(typeof date === "string" ? parseISO(date) : date);
}

/** 로컬 시간대 기준 YYYY-MM-DD */
export function formatDate(date: DateInput): string {
  return format(new Date(date), "yyyy-MM-dd");
}

export function isTodayOrYesterday(
  target: ReadingDate | null | undefined,
  today: ReadingDate = getTodayReadingDate()
): boolean {
  if (!target) return false;

  const diff = diffReadingDays(today, target);
  return diff === 0 || diff === 1;
}

export function getStreakDays(
  lastFeedDate: ReadingDate | null | undefined,
  streakStartDate: ReadingDate | null | undefined,
  today: ReadingDate = getTodayReadingDate()
): number {
  if (!lastFeedDate || !streakStartDate) return 0;
  if (!isTodayOrYesterday(lastFeedDate, today)) return 0;

  return diffReadingDays(lastFeedDate, streakStartDate) + 1;
}
