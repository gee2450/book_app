import { lazy, Suspense, useEffect, useState } from "react";
import { useNavigate } from "react-router";

import { HomeMenu, PromptText, HomeStatsCard } from "./components";

import { AnimalPanel, DeviceFrame, FeedButton } from "../components";

import { useCurrentAnimal } from "@/entities/animal/data/queries";
import { useTodayRecordCount } from "@/entities/record/data/queries";

import { getStreakDays } from "@/shared/lib/date";
import { useConsumeFeedEvent } from "@/features/feedAnimal/model/feedEvent.store";
import { getAppNow } from "@/shared/lib/appDate";
import { useTodayReadingDate } from "@/shared/lib/readingDate";
import { decidePromptText } from "./model/decidePromptText";
import { useT } from "@/shared/i18n";
import { IS_DEV_TOOLS } from "@/shared/config/env";

/** 배포 빌드에서는 IS_DEV_TOOLS가 false가 되어 dev 코드가 번들에서 빠진다 */
const HomeDevMode = IS_DEV_TOOLS
  ? lazy(() => import("./dev/HomeDevMode"))
  : null;

const HomeScreen = () => {
  const t = useT();
  const navigate = useNavigate();
  const [devModeOpen, setDevModeOpen] = useState(false);

  const feedEvent = useConsumeFeedEvent();
  const today = useTodayReadingDate();

  const { data: currentAnimal } = useCurrentAnimal();
  const { data: todayRecordCount = 0 } = useTodayRecordCount(
    currentAnimal?.id,
    today,
  );

  useEffect(() => {
    if (currentAnimal?.isCompleted) {
      navigate("/ending", { replace: true });
    }
  }, [currentAnimal?.isCompleted, navigate]);

  if (!currentAnimal) return null;

  const streak = getStreakDays(
    currentAnimal.lastFeedDate,
    currentAnimal.streakStartDate,
    today,
  );

  // 문구는 날짜·상황 해시로 고르므로 리렌더해도 바뀌지 않는다.
  const promptText = decidePromptText({
    animal: currentAnimal,
    todayRecordCount,
    now: getAppNow(),
    today,
    feedEvent,
  });

  return (
    <DeviceFrame 
      {...(HomeDevMode
        ? { onDevModeClick: () => setDevModeOpen(true) }
        : {})}>
      <AnimalPanel animal={currentAnimal} minHeight={140} />
      <PromptText text={promptText} />

      <FeedButton
        text={t.home.feed}
        onClick={() => navigate("/feed")}
      />

      <HomeStatsCard
        todayRecordCount={todayRecordCount}
        streak={streak}
        feedCnt={currentAnimal.feedCnt}
        stage={currentAnimal.stage}
      />
      <HomeMenu
        onRecordClick={() => navigate("/record")}
        onCollectionClick={() => navigate("/collection")}
        onSettingsClick={() => navigate("/settings")}
      />

      {HomeDevMode && (
        <Suspense fallback={null}>
          <HomeDevMode
            open={devModeOpen}
            animal={currentAnimal}
            onClose={() => setDevModeOpen(false)}
          />
        </Suspense>
      )}
    </DeviceFrame>
  );
};

export default HomeScreen;