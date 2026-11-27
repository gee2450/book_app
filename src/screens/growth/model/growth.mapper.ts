import { getAnimalIdle } from "@/assets/images";
import type { CurrentAnimal } from "@/entities/animal/model/types";

export function getAnimalImage(animal: CurrentAnimal) {
  if (animal.stage >= 4 && animal.favoriteGenre) {
    return getAnimalIdle({
      type: animal.type,
      stage: animal.stage,
      genre: animal.favoriteGenre,
    });
  }

  return getAnimalIdle({
    type: animal.type,
    stage: animal.stage,
  });
}
