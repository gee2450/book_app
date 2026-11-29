import { useSyncExternalStore } from "react";
import { josa } from "es-hangul";

import { ko, type Messages } from "./messages/ko";
import { en } from "./messages/en";

/**
 * 다국어 (한국어 / English).
 *
 * - 컴포넌트: `const t = useT();` → `t.home.feed`, `t.record.bookCount(3)`
 *   useT()를 쓴 컴포넌트는 언어가 바뀌면 바로 다시 그려진다 (새로고침 없음).
 * - 컴포넌트 밖(모델 함수 등): `getT()`. 렌더 중에 불리면 그 컴포넌트가 다시 그려질 때 새 언어가 적용된다.
 * - 문구 추가: messages/ko.ts에 넣고 같은 자리에 messages/en.ts도 채운다 (빠지면 타입 오류).
 */

export type Language = "ko" | "en";
export type { Messages };

const LANGUAGE_KEY = "book-app-language";
const MESSAGES: Record<Language, Messages> = { ko, en };

/** 설정 화면 선택지. 이름은 각 언어로 적는다. */
export const LANGUAGE_OPTIONS: { value: Language; label: string }[] = [
  { value: "ko", label: "한국어" },
  { value: "en", label: "English" },
];

/** Intl 날짜 표시용 */
const LOCALE: Record<Language, string> = { ko: "ko-KR", en: "en-US" };

const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function isLanguage(value: string | null): value is Language {
  return value === "ko" || value === "en";
}

/** 저장된 값이 없으면 브라우저 언어 중 지원하는 첫 언어, 그것도 없으면 한국어 */
function detectLanguage(): Language {
  for (const tag of navigator.languages ?? [navigator.language]) {
    const base = tag.toLowerCase().split("-")[0];
    if (isLanguage(base)) return base;
  }
  return "ko";
}

let current: Language = (() => {
  const stored = localStorage.getItem(LANGUAGE_KEY);
  return isLanguage(stored) ? stored : detectLanguage();
})();

function applyDocumentLanguage() {
  document.documentElement.lang = current;
}
applyDocumentLanguage();

export function getLanguage(): Language {
  return current;
}

export function setLanguage(language: Language) {
  localStorage.setItem(LANGUAGE_KEY, language);
  if (language === current) return;

  current = language;
  applyDocumentLanguage();
  listeners.forEach((listener) => listener());
}

export function useLanguage(): Language {
  return useSyncExternalStore(subscribe, getLanguage);
}

export function getLocale(): string {
  return LOCALE[current];
}

export function getT(): Messages {
  return MESSAGES[current];
}

/** 현재 언어의 문구. 언어가 바뀌면 이 컴포넌트를 다시 그린다. */
export function useT(): Messages {
  return MESSAGES[useLanguage()];
}

type JosaOption = Parameters<typeof josa>[1];

/**
 * 문구의 `{name}` / `{name|이/가}` 자리를 이름으로 채운다.
 * 한국어는 이름에 맞는 조사를 붙이고, 다른 언어는 이름만 넣는다.
 */
export function fillName(template: string, name: string): string {
  return template.replace(/\{name(?:\|([^}]+))?\}/g, (_, particle?: string) =>
    particle && current === "ko" ? josa(name, particle as JosaOption) : name,
  );
}
