import { useNavigate } from "react-router";
import { useQueryClient } from "@tanstack/react-query";

import type { CurrentAnimal, Stage } from "@/entities/animal/model/types";
import { animalKeys } from "@/entities/animal/data/keys";
import { recordKeys } from "@/entities/record/data/keys";
import { bookKeys } from "@/entities/book/data/keys";
import { moveAppDateToNextDay } from "@/shared/lib/appDate";

import { devFeedUntilNextStage } from "./devFeedUntilNextStage";

/** 홈 DEV MODE 모달의 동작 모음 */
export function useDevMode(animal: CurrentAnimal, onClose: () => void) {
  const navigate = useNavigate();
  const qc = useQueryClient();

  const goNextDay = async () => {
    moveAppDateToNextDay();
    await qc.invalidateQueries({
      queryKey: recordKeys.todayCountAll(animal.id),
    });
  };

  /** 데이터는 바꾸지 않고 성장 연출만 미리 본다 */
  const previewGrowth = () => {
    onClose();

    if (animal.stage === 5) {
      navigate("/ending", { replace: true });
      return;
    }

    navigate("/growth", {
      state: {
        prevAnimal: animal,
        nextAnimal: { ...animal, stage: (animal.stage + 1) as Stage },
      },
    });
  };

  /** 실제 기록을 남기며 다음 단계(또는 엔딩)까지 먹인다 */
  const feedUntilNextStage = async () => {
    const res = await devFeedUntilNextStage();

    await Promise.all([
      qc.invalidateQueries({ queryKey: animalKeys.all, exact: false }),
      qc.invalidateQueries({ queryKey: recordKeys.all, exact: false }),
      qc.invalidateQueries({ queryKey: bookKeys.all, exact: false, type: "all" }),
    ]);

    if (!res) return;
    onClose();

    const { prevAnimal, currentAnimal: nextAnimal } = res;
    if (nextAnimal.isCompleted) {
      navigate("/ending", { replace: true });
      return;
    }
    if (prevAnimal.stage !== nextAnimal.stage) {
      navigate("/growth", { state: { prevAnimal, nextAnimal } });
    }
  };

  return { goNextDay, previewGrowth, feedUntilNextStage };
}
