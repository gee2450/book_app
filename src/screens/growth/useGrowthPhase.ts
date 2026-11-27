import { useEffect, useState } from "react";
import { GROWTH_TIMELINE, type GrowthPhase } from "./model/growth.config";

/** 타임라인에 따라 phase를 진행시키고, 끝나면 onExit 호출 */
export default function useGrowthPhase(enabled: boolean, onExit: () => void) {
  const [phase, setPhase] = useState<GrowthPhase>("dim");

  useEffect(() => {
    if (!enabled) return;

    const timers = [
      window.setTimeout(() => setPhase("charge"), GROWTH_TIMELINE.charge),
      window.setTimeout(() => setPhase("burst"), GROWTH_TIMELINE.burst),
      window.setTimeout(() => setPhase("reveal"), GROWTH_TIMELINE.reveal),
      window.setTimeout(onExit, GROWTH_TIMELINE.exit),
    ];

    return () => timers.forEach(window.clearTimeout);
  }, [enabled, onExit]);

  return {
    phase,
    isCharging: phase === "charge",
    hasBurst: phase === "burst" || phase === "reveal",
    isRevealed: phase === "reveal",
  };
}
