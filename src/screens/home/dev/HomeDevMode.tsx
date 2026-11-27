import type { CurrentAnimal } from "@/entities/animal/model/types";
import { useAppDateKey } from "@/shared/lib/appDate";

import DevModeModal from "./DevModeModal";
import { useDevMode } from "./useDevMode";

type Props = {
  open: boolean;
  animal: CurrentAnimal;
  onClose: () => void;
};

/**
 * 홈 DEV MODE 진입점.
 * Home에서 import.meta.env.DEV일 때만 lazy import 하므로 배포 번들에는 포함되지 않는다.
 */
export default function HomeDevMode({ open, animal, onClose }: Props) {
  const dateLabel = useAppDateKey();
  const { goNextDay, previewGrowth, feedUntilNextStage } = useDevMode(animal, onClose);

  return (
    <DevModeModal
      open={open}
      label={dateLabel}
      onClose={onClose}
      onNextDay={goNextDay}
      onTestGrowth={previewGrowth}
      onTestFeedUntilNextStage={feedUntilNextStage}
    />
  );
}
