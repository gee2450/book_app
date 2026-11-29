import { useSyncExternalStore } from "react";
import { addDays, format } from "date-fns";
import { IS_DEV_TOOLS } from "@/shared/config/env";

const DEV_DATE_KEY = "book-app-dev-date";

/** DEV 날짜가 바뀌면 구독 중인 컴포넌트를 다시 그리기 위한 리스너 */
const listeners = new Set<() => void>();

function notify() {
  listeners.forEach((listener) => listener());
}

export function subscribeAppDate(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function isValidDate(value: string | null): value is string {
  if (!value) return false;
  return !Number.isNaN(new Date(value).getTime());
}

/** 앱이 참조하는 현재 시각 */
export function getAppNow(): Date {
  if (IS_DEV_TOOLS) {
    const stored = localStorage.getItem(DEV_DATE_KEY);
    if (isValidDate(stored)) {
      return new Date(stored);
    }
  }

  return new Date();
}

/** 앱 기준 현재 시각 ISO */
export function nowIso(): string {
  return getAppNow().toISOString();
}

/** YYYY-MM-DD (로컬 시간대 기준) */
export function getAppDateKey(): string {
  return format(getAppNow(), "yyyy-MM-dd");
}

/** 화면 표시용 */
export function getAppDateLabel(): string {
  return getAppDateKey();
}

/** DEV에서만 하루 전진 */
export function moveAppDateToNextDay(): string {
  const next = addDays(getAppNow(), 1);

  if (IS_DEV_TOOLS) {
    localStorage.setItem(DEV_DATE_KEY, next.toISOString());
    notify();
  }

  return next.toISOString();
}

/** 필요하면 나중에만 사용 */
export function clearAppDateOverride() {
  localStorage.removeItem(DEV_DATE_KEY);
  notify();
}

/** 앱 날짜(YYYY-MM-DD)를 구독한다. DEV에서 날짜를 옮기면 다시 렌더된다. */
export function useAppDateKey(): string {
  return useSyncExternalStore(subscribeAppDate, getAppDateKey);
}
