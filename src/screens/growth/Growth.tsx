import { useCallback, useEffect, useMemo } from "react";
import { useLocation, useNavigate } from "react-router";
import { motion } from "motion/react";

import {
  BurstEffect,
  ChargeMotes,
  Embers,
  GrowthBackdrop,
  LevelUpTitle,
  LightRays,
  NextAnimal,
  PrevAnimal,
  Twinkles,
} from "./components";
import type { GrowthLocationState } from "./model/growth.config";
import { getAnimalImage } from "./model/growth.mapper";
import useGrowthPhase from "./useGrowthPhase";

const SCREEN_SHAKE = { x: [0, -7, 6, -4, 3, 0], y: [0, 4, -3, 2, -1, 0] };

export default function GrowthScreen() {
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state as GrowthLocationState | null;

  const prevAnimal = state?.prevAnimal;
  const nextAnimal = state?.nextAnimal;
  const hasAnimals = !!prevAnimal && !!nextAnimal;

  const goHome = useCallback(
    () => navigate("/home", { replace: true }),
    [navigate]
  );

  const { phase, isCharging, hasBurst, isRevealed } = useGrowthPhase(
    hasAnimals,
    goHome
  );

  const prevSrc = useMemo(
    () => (prevAnimal ? getAnimalImage(prevAnimal) : ""),
    [prevAnimal]
  );

  const nextSrc = useMemo(
    () => (nextAnimal ? getAnimalImage(nextAnimal) : ""),
    [nextAnimal]
  );

  useEffect(() => {
    if (!hasAnimals) goHome();
  }, [hasAnimals, goHome]);

  if (!prevAnimal || !nextAnimal) return null;

  // 등장 이후에는 탭하여 바로 넘어갈 수 있음
  const handleSkip = () => {
    if (isRevealed) goHome();
  };

  return (
    <motion.div
      className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-b from-[#F8EAD8] to-[#EDD5B8]"
      onClick={handleSkip}
      animate={hasBurst ? SCREEN_SHAKE : {}}
      transition={{ duration: 0.45, ease: "easeOut" }}
    >
      <GrowthBackdrop
        isCharging={isCharging}
        hasBurst={hasBurst}
        isRevealed={isRevealed}
      />
      <LightRays phase={phase} />

      {isCharging && <ChargeMotes />}
      {hasBurst && <BurstEffect />}
      {isRevealed && (
        <>
          <Twinkles />
          <Embers />
          <LevelUpTitle from={prevAnimal.stage} to={nextAnimal.stage} />
        </>
      )}

      <div className="relative z-40 grid place-items-center">
        <PrevAnimal
          src={prevSrc}
          isCharging={isCharging}
          hasBurst={hasBurst}
        />
        {isRevealed && <NextAnimal src={nextSrc} />}
      </div>
    </motion.div>
  );
}
