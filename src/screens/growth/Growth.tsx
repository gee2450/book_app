import { useCallback, useEffect, useMemo, useRef } from "react";
import { useLocation, useNavigate } from "react-router";
import { motion } from "motion/react";
import { hasAppHistory } from "@/shared/lib/useGoBack";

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

  // 먹이주기 화면을 replace해서 들어오므로 뒤로 가면 원래 홈이다.
  // 타이머와 탭이 둘 다 부를 수 있어서 한 번만 실행한다 (-1이 두 번이면 앱 밖으로 나감).
  const exitedRef = useRef(false);
  const goHome = useCallback(() => {
    if (exitedRef.current) return;
    exitedRef.current = true;
    if (hasAppHistory()) navigate(-1);
    else navigate("/home", { replace: true });
  }, [navigate]);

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
