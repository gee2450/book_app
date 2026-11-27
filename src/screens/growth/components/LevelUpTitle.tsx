import { motion } from "motion/react";

const TITLE_LETTERS = "Level UP!".split("");

type LevelUpTitleProps = {
  from: number;
  to: number;
};

/** STAGE 뱃지 + 글자별로 튀어오르는 Level UP 타이틀 */
export default function LevelUpTitle({ from, to }: LevelUpTitleProps) {
  return (
    <div className="pointer-events-none absolute top-[17%] z-50 flex flex-col items-center">
      <motion.div
        className="mb-3 rounded-full border border-[#FFE3A3]/60 bg-[#3B2A1A]/50 px-3 py-1 text-xs font-bold tracking-widest text-[#FFE9B8]"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.35 }}
      >
        STAGE {from} → {to}
      </motion.div>

      <div className="flex text-4xl font-black">
        {TITLE_LETTERS.map((ch, i) => (
          <motion.span
            key={i}
            className="inline-block bg-gradient-to-b from-[#FFFBEA] to-[#FFC24D] bg-clip-text text-transparent"
            style={{
              filter:
                "drop-shadow(0 2px 0 #8B5A2B) drop-shadow(0 0 10px rgba(255, 200, 90, 0.6))",
              whiteSpace: "pre",
            }}
            initial={{ opacity: 0, y: 24, scale: 0.4 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              type: "spring",
              stiffness: 420,
              damping: 14,
              delay: 0.15 + i * 0.045,
            }}
          >
            {ch}
          </motion.span>
        ))}
      </div>
    </div>
  );
}
