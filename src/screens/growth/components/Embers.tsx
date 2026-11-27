import { motion } from "motion/react";
import { EMBERS } from "../model/growth.particles";

/** 아래에서 천천히 떠오르는 금빛 입자 */
export default function Embers() {
  return (
    <div className="pointer-events-none absolute inset-0 z-35 overflow-hidden">
      {EMBERS.map((e) => (
        <motion.div
          key={e.id}
          className="absolute bottom-0 rounded-full bg-[#FFD77A]"
          style={{
            left: `${e.left}%`,
            width: e.size,
            height: e.size,
            boxShadow: "0 0 6px 1px rgba(255, 200, 90, 0.8)",
          }}
          initial={{ y: 20, x: 0, opacity: 0 }}
          animate={{ y: -520, x: e.drift, opacity: [0, 0.9, 0] }}
          transition={{
            duration: e.duration,
            delay: e.delay,
            repeat: Infinity,
            ease: "easeOut",
          }}
        />
      ))}
    </div>
  );
}
