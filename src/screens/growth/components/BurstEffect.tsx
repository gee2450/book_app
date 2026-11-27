import { motion } from "motion/react";
import { BURST_SPARKS } from "../model/growth.particles";
import Star from "./Star";

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

/** 화면 플래시 + 충격파 + 스파크 */
export default function BurstEffect() {
  return (
    <>
      {/* 화면 전체 플래시 */}
      <motion.div
        className="pointer-events-none absolute inset-0 z-60 bg-white"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.95, 0] }}
        transition={{ duration: 0.9, times: [0, 0.12, 1], ease: "easeOut" }}
      />

      {/* 충격파 */}
      {[0, 1].map((i) => (
        <motion.div
          key={`wave-${i}`}
          className="pointer-events-none absolute left-1/2 top-1/2 z-25 -ml-[80px] -mt-[80px] h-[160px] w-[160px] rounded-full border-[3px] border-[#FFE9A8]"
          style={{
            boxShadow:
              "0 0 24px 6px rgba(255, 214, 130, 0.6), inset 0 0 24px 6px rgba(255, 214, 130, 0.6)",
          }}
          initial={{ scale: 0.2, opacity: 1 }}
          animate={{ scale: 4.2, opacity: 0 }}
          transition={{ duration: 1.1, delay: i * 0.18, ease: EASE_OUT_EXPO }}
        />
      ))}

      {/* 스파크 */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 z-45">
        {BURST_SPARKS.map((s) => (
          <motion.div
            key={s.id}
            className="absolute text-[#FFE28A]"
            style={{
              marginLeft: -s.size / 2,
              marginTop: -s.size / 2,
              filter: "drop-shadow(0 0 6px rgba(255, 200, 90, 0.9))",
            }}
            initial={{ x: 0, y: 0, scale: 0, rotate: 0, opacity: 1 }}
            animate={{
              x: s.x,
              y: s.y,
              scale: [0, 1.3, 0],
              rotate: s.rotate,
              opacity: [1, 1, 0],
            }}
            transition={{ duration: s.duration, ease: EASE_OUT_EXPO }}
          >
            <Star size={s.size} />
          </motion.div>
        ))}
      </div>
    </>
  );
}
