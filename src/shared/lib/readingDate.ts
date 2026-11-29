import { useSyncExternalStore } from "react";
import { differenceInCalendarDays, format, parseISO, subDays } from "date-fns";

import { getAppNow, subscribeAppDate } from "./appDate";

/**
 * 앱에서 "오늘"을 판단하는 모든 곳(오늘 읽었는지, 연속 기록, 먹이 하루 1회, 기록 날짜 표시 등)은
 * 달력 날짜가 아니라 getReadingDate()의 독서 날짜를 쓴다.
 */

export type ReadingDate = string;

const DAY_START_HOUR_KEY = "book-app-day-start-hour";

export const DEFAULT_DAY_START_HOUR = 4;
export const MIN_DAY_START_HOUR = 0;
export const MAX_DAY_START_HOUR = 6;

export const DAY_START_HOUR_OPTIONS = Array.from(
  { length: MAX_DAY_START_HOUR - MIN_DAY_START_HOUR + 1 },
  (_, i) => MIN_DAY_START_HOUR + i,
);

const listeners = new Set<() => void>();

function subscribeDayStartHour(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function isValidDayStartHour(value: number): boolean {
  return Number.isInteger(value) && value >= MIN_DAY_START_HOUR && value <= MAX_DAY_START_HOUR;
}

export function getDayStartHour(): number {
  const stored = localStorage.getItem(DAY_START_HOUR_KEY);
  const hour = stored === null ? NaN : Number(stored);
  return isValidDayStartHour(hour) ? hour : DEFAULT_DAY_START_HOUR;
}

/** 앞으로 남기는 기록에만 적용된다 (지난 기록의 독서 날짜는 그대로) */
export function setDayStartHour(hour: number) {
  if (!isValidDayStartHour(hour)) return;
  localStorage.setItem(DAY_START_HOUR_KEY, String(hour));
  listeners.forEach((listener) => listener());
}

export function useDayStartHour(): number {
  return useSyncExternalStore(subscribeDayStartHour, getDayStartHour);
}

/** 하루 시작 시간 전에 한 기록은 전날로 친다 (4시 설정 → 새벽 2시 기록은 전날) */
export function getReadingDate(
  at: string | Date = getAppNow(),
  dayStartHour: number = getDayStartHour(),
): ReadingDate {
  const date = new Date(at);
  // 시간을 빼지 않고 "현지 시각의 시"로 비교해야 서머타임이 있는 지역에서도 어긋나지 않는다
  const day = date.getHours() < dayStartHour ? subDays(date, 1) : date;
  return format(day, "yyyy-MM-dd");
}

export function getTodayReadingDate(): ReadingDate {
  return getReadingDate(getAppNow());
}

export function readingDateToDate(readingDate: ReadingDate): Date {
  return parseISO(readingDate);
}

/** a - b */
export function diffReadingDays(a: ReadingDate, b: ReadingDate): number {
  return differenceInCalendarDays(parseISO(a), parseISO(b));
}

function subscribeToday(listener: () => void) {
  const offAppDate = subscribeAppDate(listener);
  const offDayStart = subscribeDayStartHour(listener);
  // 앱을 켜 둔 채 날이 바뀌었다가 다시 돌아온 경우
  document.addEventListener("visibilitychange", listener);
  return () => {
    offAppDate();
    offDayStart();
    document.removeEventListener("visibilitychange", listener);
  };
}

export function useTodayReadingDate(): ReadingDate {
  return useSyncExternalStore(subscribeToday, getTodayReadingDate);
}
