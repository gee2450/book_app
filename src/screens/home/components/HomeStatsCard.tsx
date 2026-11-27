import NineSliceBox from "@/shared/NineSliceBox";
import { ui } from "@/assets/images";
import type { Stage } from "@/entities/animal/model/types";
import { getRemainingFeedCnt } from "@/entities/animal/model/growth";

type Props = {
  todayRecordCount: number;
  streak: number;
  feedCnt: number;
  stage: Stage;
};

export default function HomeStatsCard({
  todayRecordCount,
  streak,
  feedCnt,
  stage,
}: Props) {
  const { kind, remaining } = getRemainingFeedCnt(feedCnt, stage);
  const goalLabel = kind === "ending" ? "엔딩까지" : "다음 성장까지";

  return (
    <div className="flex justify-center">
      <NineSliceBox
        frameUrl={ui("small_scroll.webp")}
        slice="60 48 60 48"
        borderWidth="12px 40px 15px 40px"
        imageWidth="12px 10px 12px 10px"
        className="w-full place-content-center"
      >
        <div className="flex items-center justify-center text-center">
          <div className="flex flex-1 items-center justify-center gap-1.5 self-center">
            <span className="home-stats-label">오늘</span>
            <span className="home-stats-value font-semibold"
              style={{ position: "relative", top: "0.3px" }}
            >
              {todayRecordCount}
            </span>
          </div>

          <div className="mx-3 h-6 w-px bg-[#cdbda7]" />

          <div className="flex flex-1 items-center justify-center gap-1.5 self-center">
            <span className="home-stats-label">연속</span>
            <span className="home-stats-value font-semibold"
              style={{ position: "relative", top: "0.3px" }}
            >
              {streak}
            </span>
            <span className="home-stats-label">일</span>
          </div>
        </div>

        <div className="mx-auto my-0.5 h-px w-4/5 bg-[#cdbda7]" />

        <div className="flex items-center justify-center gap-1.5">
          <span className="home-stats-label">{goalLabel}</span>
          <span className="home-stats-value font-semibold"
            style={{ position: "relative", top: "0.3px" }}
          >
            {remaining}
          </span>
          <span className="home-stats-label">번</span>
        </div>
      </NineSliceBox>
    </div>
  );
}