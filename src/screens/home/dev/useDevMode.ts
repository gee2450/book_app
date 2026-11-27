import { useNavigate } from "react-router";
import { useQueryClient } from "@tanstack/react-query";

import type { CurrentAnimal, Stage } from "@/entities/animal/model/types";
import { animalKeys } from "@/entities/animal/data/keys";
import { recordKeys } from "@/entities/record/data/keys";
import { GENRE } from "@/entities/book/model/types";
import { db } from "@/shared/infra/db/appDb";
import { moveAppDateToNextDay } from "@/shared/lib/appDate";
import { calcNextGrowthState } from "@/features/feedAnimal/model/feedAnimal.rules";
import { calcFavoriteGenre } from "@/features/feedAnimal/model/feedAnimal.helpers";

/** 홈 DEV MODE 모달의 동작 모음 */
export function useDevMode(animal: CurrentAnimal, onClose: () => void) {
  const navigate = useNavigate();
  const qc = useQueryClient();

  const goNextDay = async () => {
    moveAppDateToNextDay();
    await qc.invalidateQueries({
      queryKey: recordKeys.todayCount(animal.id),
    });
  };

  /** 데이터는 바꾸지 않고 성장 연출만 미리 본다 */
  const previewGrowth = () => {
    onClose();

    if (animal.stage === 5) {
      navigate("/ending");
      return;
    }

    navigate("/growth", {
      state: {
        prevAnimal: animal,
        nextAnimal: { ...animal, stage: (animal.stage + 1) as Stage },
      },
    });
  };

  /** 기록 없이 먹이 횟수만 10 올린다 */
  const addFeedCnt = async () => {
    const current = await db.current_animal.get("current");
    if (!current) return;

    const newFeedCnt = current.feedCnt + 10;
    const { nextStage, shouldSetFavoriteGenre } = calcNextGrowthState(current, newFeedCnt);

    let nextFavoriteGenre = current.favoriteGenre;
    if (shouldSetFavoriteGenre) {
      nextFavoriteGenre = (await calcFavoriteGenre(current.animalId)) ?? GENRE.Unknown;
    }

    await db.current_animal.update("current", {
      feedCnt: newFeedCnt,
      stage: nextStage,
      favoriteGenre: nextFavoriteGenre ?? null,
    });

    await qc.invalidateQueries({ queryKey: animalKeys.current() });
  };

  return { goNextDay, previewGrowth, addFeedCnt };
}
