import React, { useEffect } from "react";
import { motion } from "motion/react";

type Props = {
  title: string;
  children: React.ReactNode;
  actions: React.ReactNode;
  /** 없으면 바깥·Esc로 닫히지 않는다 (작업 중일 때) */
  onClose?: () => void;
};

/** 닫힘 애니메이션을 위해 부모가 <AnimatePresence>로 감싼다 */
export default function Dialog({ title, children, actions, onClose }: Props) {
  useEffect(() => {
    if (!onClose) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-1000 flex items-center justify-center px-6">
      <motion.div
        className="absolute inset-0 bg-black/45"
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
      />

      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="relative w-full max-w-90 rounded-2xl border border-[#D9B8AC] bg-[#FFF8F5] p-5 shadow-xl"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.2 }}
      >
        <h3 className="text-lg font-black text-[#3B2A1A]">{title}</h3>
        <div className="mt-3 text-base text-[#4C342E]">{children}</div>
        <div className="mt-5 flex flex-wrap justify-end gap-2">{actions}</div>
      </motion.div>
    </div>
  );
}
