import { motion } from "motion/react";
import { CHARGE_MOTES } from "../model/growth.particles";

/** 중앙으로 빨려 들어가는 빛 입자 */
export default function ChargeMotes() {
  return (
    <div className="pointer-events-none absolute left-1/2 top-1/2 z-35">
      {CHARGE_MOTES.map((m) => (
        <motion.div
          key={m.id}
          className="absolute rounded-full bg-[#FFF3C4]"
          style={{
            width: m.size,
            height: m.size,
            marginLeft: -m.size / 2,
            marginTop: -m.size / 2,
            boxShadow: "0 0 8px 2px rgba(255, 214, 120, 0.9)",
          }}
          initial={{ x: m.x, y: m.y, opacity: 0, scale: 1 }}
          animate={{
            x: [m.x, 0],
            y: [m.y, 0],
            opacity: [0, 1, 0],
            scale: [1, 0.3],
          }}
          transition={{
            duration: m.duration,
            delay: m.delay,
            ease: "easeIn",
            repeat: Infinity,
            repeatDelay: 0.15,
          }}
        />
      ))}
    </div>
  );
}
