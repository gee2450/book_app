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
      {/*
        이미지를 flex 아이템으로 두면 iOS WebKit이 너비를 계산할 때 max-h-full(%)을 풀지 못해
        너비가 0이 되어 여우가 사라지는 경우가 있다(주소창이 접히며 높이가 바뀔 때 등).
        높이가 확정된 박스 안에 absolute로 놓아 %가 항상 그 박스 기준으로 계산되게 한다.
        영역이 줄어들면 max-h-full 때문에 이미지가 비율을 유지한 채 작아진다.
      */}
      <div
        className={[
          "absolute inset-x-0 top-0",
          animal.stage === 1 ? "bottom-3" : "bottom-0",
        ].join(" ")}
      >
        <Image
          imageUrl={imageUrl}
          stage={animal.stage}
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-auto max-w-full"
        />
      </div>
    </CharacterFrame>
  );
}

export default AnimalPanel;