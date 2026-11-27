import NamePlate from "./NamePlate";
import Image from "./Image";
import CharacterFrame from "../CharacterFrame";
import type { AnimalDetail } from "@/entities/animal/model/types";
import { getAnimalIdle } from "@/assets/images";

type AnimalPanelProps = {
  animal: AnimalDetail;
  height?: number;
  /** CharacterFrame 최소 높이 (기본 200px) */
  minHeight?: number;
  className?: string;
};

function AnimalPanel({ animal, height, minHeight, className }: AnimalPanelProps) {
  const imageUrl =
    animal.stage >= 4 && animal.favoriteGenre
      ? getAnimalIdle({
        type: animal.type,
        stage: animal.stage,
        genre: animal.favoriteGenre,
      })
      : getAnimalIdle({
        type: animal.type,
        stage: animal.stage,
      });

  return (
    <CharacterFrame
      height={height}
      minHeight={minHeight}
      className={className}
      bottomSlot={<NamePlate name={animal.name} />}
    >
      <div className="relative w-full h-full flex items-end justify-center">
        <div
          className={[
            animal.stage === 1 ? "pb-3" : "",
            // 영역이 줄어들면 이미지가 비율을 유지한 채 작아지도록 높이를 넘겨준다
            "flex h-full min-h-0 items-end justify-center",
          ]
            .filter(Boolean)
            .join(" ")}
        >
          <Image
            imageUrl={imageUrl}
            stage={animal.stage}
            className="object-contain"
          />
        </div>
      </div>
    </CharacterFrame>
  );
}

export default AnimalPanel;