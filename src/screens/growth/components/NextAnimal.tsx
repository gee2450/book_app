import { motion } from "motion/react";
import { SILHOUETTE_FILTER } from "../model/growth.config";

/** 다음 동물: 흰 실루엣으로 튀어나온 뒤 색이 입혀지고 둥실 떠 있음 */
export default function NextAnimal({ src }: { src: string }) {
  return (
    <motion.div
      className="relative [grid-area:1/1]"
      style={{ filter: "drop-shadow(0 0 18px rgba(255, 214, 120, 0.55))" }}
      initial={{ scale: 0.3, opacity: 0 }}
      animate={{ scale: 1.1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 260, damping: 13 }}
    >
      <motion.div
        className="relative"
        animate={{ y: [0, -6, 0] }}
        transition={{
          duration: 2.4,
          delay: 0.8,
          repeat: Infinity,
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
          style={{ filter: SILHOUETTE_FILTER }}
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 0.9, delay: 0.25, ease: "easeOut" }}
          draggable={false}
        />
      </motion.div>
    </motion.div>
  );
}
