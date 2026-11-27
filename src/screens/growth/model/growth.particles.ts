// 렌더 순수성을 위해 모듈 레벨에서 1회만 생성하는 랜덤 파티클 데이터

const rand = (min: number, max: number) => min + Math.random() * (max - min);

/** 원 둘레 위의 좌표 */
const polar = (angle: number, radius: number) => ({
  x: Math.cos(angle) * radius,
  y: Math.sin(angle) * radius,
});

/** 중앙으로 빨려 들어가는 빛 입자 */
export const CHARGE_MOTES = Array.from({ length: 22 }, (_, i) => ({
  id: i,
  ...polar(rand(0, Math.PI * 2), rand(130, 240)),
  size: rand(3, 7),
  delay: rand(0, 1.1),
  duration: rand(0.6, 0.95),
}));

/** 폭발 시 바깥으로 튀는 스파크 */
export const BURST_SPARKS = Array.from({ length: 16 }, (_, i) => ({
  id: i,
  ...polar((i / 16) * Math.PI * 2 + rand(-0.15, 0.15), rand(150, 270)),
  size: rand(10, 20),
  rotate: rand(90, 270),
  duration: rand(0.8, 1.2),
}));

/** 새 동물 주변 반짝임 */
export const TWINKLES = Array.from({ length: 9 }, (_, i) => ({
  id: i,
  ...polar((i / 9) * Math.PI * 2 + rand(-0.3, 0.3), rand(95, 150)),
  size: rand(8, 15),
  delay: rand(0, 1.4),
}));

/** 아래에서 떠오르는 금빛 입자 */
export const EMBERS = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  left: rand(5, 95),
  size: rand(2, 5),
  drift: rand(-30, 30),
  delay: rand(0, 1.8),
  duration: rand(2.2, 3.4),
}));
