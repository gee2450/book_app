import { motion } from "motion/react";
import { CHARGE_DURATION } from "../model/growth.config";

type GrowthBackdropProps = {
  isCharging: boolean;
  hasBurst: boolean;
  isRevealed: boolean;
};

/** 어두운 배경 + 중앙 glow + 바닥 빛 웅덩이 */
export default function GrowthBackdrop({
  isCharging,
  hasBurst,
  isRevealed,
}: GrowthBackdropProps) {
  return (
    <>
      {/* 배경 어둡게 (중앙은 은은하게 밝음) */}
      <motion.div
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(40, 24, 10, 0.35) 0%, rgba(20, 12, 5, 0.75) 70%)",
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      />

      {/* 중앙 glow: 충전 중 맥동하며 커지고, 등장 후 은은하게 유지 */}
      <motion.div
        className="pointer-events-none absolute left-1/2 top-1/2 z-20 -ml-[140px] -mt-[140px] h-[280px] w-[280px] rounded-full blur-2xl"
        style={{
          background:
            "radial-gradient(circle, rgba(255, 252, 235, 0.95) 0%, rgba(255, 214, 120, 0.55) 40%, transparent 70%)",
        }}
        initial={{ opacity: 0, scale: 0.3 }}
        animate={
          isCharging
            ? { opacity: [0.2, 0.7, 0.4, 0.9], scale: [0.4, 0.8, 0.7, 1.1] }
            : hasBurst
              ? { opacity: 0.7, scale: 1.25 }
              : { opacity: 0, scale: 0.3 }
        }
        transition={{
          duration: isCharging ? CHARGE_DURATION : 0.6,
          ease: "easeInOut",
        }}
      />

      {/* 바닥 빛 웅덩이 */}
      <motion.div
        className="pointer-events-none absolute left-1/2 top-1/2 z-30 -ml-[110px] mt-[80px] h-10 w-[220px] rounded-full"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(255, 214, 120, 0.7) 0%, rgba(255, 170, 70, 0.25) 50%, transparent 72%)",
          filter: "blur(6px)",
        }}
        initial={{ opacity: 0, scaleX: 0.4 }}
        animate={
          isRevealed
            ? { opacity: 1, scaleX: 1 }
            : isCharging
              ? { opacity: 0.4, scaleX: 0.7 }
              : { opacity: 0, scaleX: 0.4 }
        }
        transition={{ duration: 0.6, ease: "easeOut" }}
      />
    </>
  );
}
