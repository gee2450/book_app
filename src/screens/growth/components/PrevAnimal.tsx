import { motion } from "motion/react";
import { CHARGE_DURATION, SILHOUETTE_FILTER } from "../model/growth.config";

/** 점점 빨라지는 흰 실루엣 점멸 키프레임 */
const FLICKER_OPACITY = [0, 0.9, 0, 0.9, 0, 1, 0, 1, 0.2, 1, 1];
const FLICKER_TIMES = [0, 0.22, 0.38, 0.52, 0.63, 0.72, 0.8, 0.86, 0.91, 0.95, 1];

type PrevAnimalProps = {
  src: string;
  isCharging: boolean;
  hasBurst: boolean;
};

/** 이전 동물: 둥실 떠오르며 점점 빠르게 하얗게 점멸하다 폭발과 함께 사라짐 */
export default function PrevAnimal({ src, isCharging, hasBurst }: PrevAnimalProps) {
  return (
    <motion.div
      className="relative [grid-area:1/1]"
      initial={{ scale: 1, y: 0, opacity: 1 }}
      animate={
        hasBurst
          ? { scale: 1.4, opacity: 0 }
          : isCharging
            ? { scale: 1.15, y: [0, -10, -4, -12] }
            : { scale: 1, y: 0 }
      }
      transition={{
        duration: hasBurst ? 0.25 : CHARGE_DURATION,
        ease: "easeInOut",
      }}
    >
      <img
        src={src}
        alt=""
        className="h-45 w-auto max-w-none object-contain"
        draggable={false}
      />
      <motion.img
        src={src}
        alt=""
        className="absolute inset-0 h-full w-full object-contain"
        style={{
          filter: `${SILHOUETTE_FILTER} drop-shadow(0 0 12px rgba(255, 236, 170, 0.9))`,
        }}
        initial={{ opacity: 0 }}
        animate={
          isCharging
            ? { opacity: FLICKER_OPACITY }
            : { opacity: hasBurst ? 1 : 0 }
        }
        transition={
          isCharging
            ? { duration: CHARGE_DURATION, times: FLICKER_TIMES, ease: "easeInOut" }
            : { duration: 0.15 }
        }
        draggable={false}
      />
    </motion.div>
  );
}
