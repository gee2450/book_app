import { useCallback, useEffect, useMemo, useState } from "react";
import { useCurrentAnimal } from "@/entities/animal/data/queries";
import { useCreateJourney } from "@/features/createJourney";

import { EndingIntro, EndingContent } from "./components";

import {
  IMAGE_REVEAL_MS,
  INTRO_1_HOLD_MS,
  INTRO_2_HOLD_MS,
  INTRO_PAUSE_MS,
  RESULT_TEXT_HOLD_MS,
} from "./model/ending.config";
import {
  getEndingImageByGenre,
  getEndingTitleByGenre,
} from "./model/ending.mapper";
import BlurBackground from "./components/BlurBackground";
import { GENRE } from "@/entities/book/model/types";
import { useT } from "@/shared/i18n";

type EndingPhase =
  | "intro1"
  | "introPause"
  | "intro2"
  | "imageReveal"
  | "resultTyping"
  | "resultHold"
  | "showButtons";


export default function EndingScreen() {
  const t = useT();
  const { data: currentAnimal } = useCurrentAnimal();
  const { mutate: createJourney } = useCreateJourney();

  const favoriteGenre = currentAnimal?.favoriteGenre ?? GENRE.Unknown;
  const animalName = currentAnimal?.name ?? t.ending.defaultName;

  const endingImage = useMemo(
    () => getEndingImageByGenre(favoriteGenre),
    [favoriteGenre]
  );

  const endingJob = getEndingTitleByGenre(favoriteGenre);
  const resultText = t.ending.result(animalName, endingJob);

  const [phase, setPhase] = useState<EndingPhase>("intro1");

  useEffect(() => {
    if (!currentAnimal?.isCompleted) return;
    createJourney();
  }, [currentAnimal?.isCompleted, createJourney]);

  useEffect(() => {
    if (phase !== "introPause") return;

    const timer = window.setTimeout(() => {
      setPhase("intro2");
    }, INTRO_PAUSE_MS);

    return () => window.clearTimeout(timer);
  }, [phase]);

  useEffect(() => {
    if (phase !== "imageReveal") return;

    const timer = window.setTimeout(() => {
      setPhase("resultTyping");
    }, IMAGE_REVEAL_MS);

    return () => window.clearTimeout(timer);
  }, [phase]);

  useEffect(() => {
    if (phase !== "resultHold") return;

    const timer = window.setTimeout(() => {
      setPhase("showButtons");
    }, RESULT_TEXT_HOLD_MS);

    return () => window.clearTimeout(timer);
  }, [phase]);

  const handleIntro1Done = useCallback(() => {
    window.setTimeout(() => {
      setPhase("introPause");
    }, INTRO_1_HOLD_MS);
  }, []);

  const handleIntro2Done = useCallback(() => {
    window.setTimeout(() => {
      setPhase("imageReveal");
    }, INTRO_2_HOLD_MS);
  }, []);

  const handleResultDone = useCallback(() => {
    window.setTimeout(() => {
      setPhase("resultHold");
    }, 0);
  }, []);

  if (!currentAnimal) return null;

  const showIntroBlack =
    phase === "intro1" || phase === "introPause" || phase === "intro2";

  const showIntro1 = phase === "intro1";
  const showIntro2 = phase === "intro2";

  const showImage =
    phase === "imageReveal" ||
    phase === "resultTyping" ||
    phase === "resultHold" ||
    phase === "showButtons";

  const showResultBox =
    phase === "resultTyping" || phase === "resultHold" || phase === "showButtons";

  return (
    <div className="relative h-full w-full overflow-hidden bg-black">
      <BlurBackground src={endingImage} visible={showImage} />

      <div
        className="relative z-10 h-full w-full flex items-center justify-center cursor-pointer"
      >
        <EndingContent
          src={endingImage}
          showImage={showImage}
          showResultBox={showResultBox}
          resultText={resultText}
          onResultDone={handleResultDone}
        />
      </div>

      {showIntroBlack && showIntro1 && (
        <EndingIntro
          key="intro1"
          visible
          text={t.ending.intro1}
          onDone={handleIntro1Done}
        />
      )}

      {showIntroBlack && showIntro2 && (
        <EndingIntro
          key="intro2"
          visible
          text={t.ending.intro2}
          onDone={handleIntro2Done}
        />
      )}

      {/* <AnimatePresence>
        {showActionModal && (
          <EndingActionModal
            key="action-modal"
            onRestart={handleRestart}
            onClose={handleCloseActionModal}
          />
        )}
      </AnimatePresence> */}
    </div>
  );
}