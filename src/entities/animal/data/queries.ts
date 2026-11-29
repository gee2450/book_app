import { useQuery, useQueryClient } from "@tanstack/react-query";
import { appDbExists, db } from "@/shared/infra/db/appDb";
import { animalKeys } from "./keys";
import type { CurrentAnimal, AnimalInfo } from "../model/types";
import { checkIsCompleted } from "../model/growth";

async function fetchAnimal(animalId: string): Promise<AnimalInfo> {
  const animal = await db.animals.get(animalId);
  if (!animal) throw new Error("Animal not found");
  return animal;
}

export function useCurrentAnimal() {
  const qc = useQueryClient();

  return useQuery({
    queryKey: animalKeys.current(),
    queryFn: async (): Promise<CurrentAnimal | null> => {
      if (!(await appDbExists())) return null;

      const current = await db.current_animal.get("current");
      if (!current) return null;

      const animal = await db.animals.get(current.animalId);
      if (!animal) return null;

      // 같은 데이터를 다시 읽지 않고 상세 캐시에 바로 채워 넣기
      qc.setQueryData(animalKeys.detail(animal.id), animal);

      return {
        id: current.animalId,
        type: animal.type,
        name: animal.name,
        feedCnt: current.feedCnt,
        stage: current.stage,
        isCompleted: checkIsCompleted(current.feedCnt ?? 0, current.stage),
        startedAt: current.startedAt,
        streakStartDate: current.streakStartDate ?? null,
        lastFeedDate: current.lastFeedDate ?? null,
        favoriteGenre: current.favoriteGenre,
      };
    },
  });
}

export function useAnimalDetail(animalId: string) {
  return useQuery({
    queryKey: animalKeys.detail(animalId),
    queryFn: () => fetchAnimal(animalId),
  });
}
