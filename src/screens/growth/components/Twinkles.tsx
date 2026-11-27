import { motion } from "motion/react";
import { TWINKLES } from "../model/growth.particles";
import Star from "./Star";

/** 새 동물 주변 반짝임 */
export default function Twinkles() {
  return (
    <div className="pointer-events-none absolute left-1/2 top-1/2 z-45">
      {TWINKLES.map((t) => (
        <motion.div
          key={t.id}
          className="absolute text-[#FFF1B8]"
          style={{
            x: t.x,
            y: t.y,
            marginLeft: -t.size / 2,
            marginTop: -t.size / 2,
            filter: "drop-shadow(0 0 4px rgba(255, 220, 120, 0.9))",
          }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: [0, 1, 0], opacity: [0, 1, 0], rotate: [0, 90] }}
          transition={{
            duration: 1.2,
            delay: 0.4 + t.delay,
            repeat: Infinity,
            repeatDelay: 0.6,
            ease: "easeInOut",
          }}
        >
          <Star size={t.size} />
        </motion.div>
      ))}
    </div>
  );
}
