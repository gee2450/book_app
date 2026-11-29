import { useSyncExternalStore } from "react";
import { differenceInCalendarDays } from "date-fns";
import { getAppNow, subscribeAppDate } from "@/shared/lib/appDate";


const LAST_BACKUP_KEY = "book-app-last-backup-at";

export const BACKUP_REMIND_DAYS = 14;

const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  const offAppDate = subscribeAppDate(listener);
  return () => {
    listeners.delete(listener);
    offAppDate();
  };
}

function notify() {
  listeners.forEach((listener) => listener());
}

export function getLastBackupAt(): string | null {
  const stored = localStorage.getItem(LAST_BACKUP_KEY);
  return stored && !Number.isNaN(new Date(stored).getTime()) ? stored : null;
}

export function setLastBackupAt(iso: string) {
  localStorage.setItem(LAST_BACKUP_KEY, iso);
  notify();
}

export function clearLastBackupAt() {
  localStorage.removeItem(LAST_BACKUP_KEY);
  notify();
}

function getDaysSinceLastBackup(): number | null {
  const last = getLastBackupAt();
  if (!last) return null;
  return Math.max(0, differenceInCalendarDays(getAppNow(), new Date(last)));
}

export function useDaysSinceLastBackup(): number | null {
  return useSyncExternalStore(subscribe, getDaysSinceLastBackup);
}
