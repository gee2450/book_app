import { motion } from "motion/react";
import type { GrowthPhase } from "../model/growth.config";

const RAY_MASK =
  "radial-gradient(circle, black 10%, rgba(0,0,0,0.6) 35%, transparent 68%)";

const RAY_STYLE_BY_PHASE: Record<GrowthPhase, { opacity: number; scale: number }> = {
  dim: { opacity: 0, scale: 0.5 },
  charge: { opacity: 0.35, scale: 0.7 },
  burst: { opacity: 0.9, scale: 1 },
  reveal: { opacity: 0.9, scale: 1 },
};

/** 회전하는 방사형 후광 */
export default function LightRays({ phase }: { phase: GrowthPhase }) {
  return (
    <motion.div
      className="pointer-events-none absolute left-1/2 top-1/2 z-15 -ml-[320px] -mt-[320px] h-[640px] w-[640px]"
      initial={RAY_STYLE_BY_PHASE.dim}
      animate={RAY_STYLE_BY_PHASE[phase]}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <motion.div
        className="h-full w-full rounded-full"
        style={{
          background:
            "repeating-conic-gradient(from 0deg, rgba(255, 232, 160, 0.55) 0deg 7deg, transparent 7deg 22deg)",
          maskImage: RAY_MASK,
          WebkitMaskImage: RAY_MASK,
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
      />
    </motion.div>
  );
}
