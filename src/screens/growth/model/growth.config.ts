import type { CurrentAnimal } from "@/entities/animal/model/types";

export type GrowthLocationState = {
  prevAnimal: CurrentAnimal;
  nextAnimal: CurrentAnimal;
};

/**
 * dim    : 배경이 어두워짐
 * charge : 빛 입자가 모여들고 이전 동물이 하얗게 점멸하며 에너지를 모음
 * burst  : 화면 플래시 + 충격파 + 스파크 폭발
 * reveal : 다음 동물 등장, 회전하는 후광과 반짝임
 */
export type GrowthPhase = "dim" | "charge" | "burst" | "reveal";

/** 각 phase 시작 시점 (ms) */
export const GROWTH_TIMELINE = {
  charge: 300,
  burst: 2100,
  reveal: 2350,
  exit: 5200,
} as const;

/** charge 연출 길이 (s) */
export const CHARGE_DURATION = 1.8;

/** 동물 이미지를 흰 실루엣으로 만드는 필터 */
export const SILHOUETTE_FILTER = "brightness(0) invert(1)";
