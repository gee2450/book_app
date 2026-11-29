import { useNavigate, useSearchParams } from "react-router";
import { TopBar } from "@/shared";
import { ui } from "@/assets/images";
import { PaperFrame } from "../components";
import { TopBanner, RecordButtons } from "./components";
import { useGoBack } from "@/shared/lib/useGoBack";
import { useT } from "@/shared/i18n";
export type TabId = "currentAnimal" | "allJourney";

export default function RecordScreen() {
  const t = useT();
  const navigate = useNavigate();
  const goBack = useGoBack("/home");
  const [searchParams, setSearchParams] = useSearchParams();

  const tab =
    (searchParams.get("tab") as TabId) ?? "currentAnimal";

  const changeTab = (next: TabId) => {
    setSearchParams({ tab: next }, { replace: true });
  };

  return (
    <div className="flex flex-col h-full w-full">
      <TopBar title={t.record.title} onBack={goBack} />

      <PaperFrame>
        <div className="relative flex-1 min-h-0 w-full overflow-y-auto">
          <div className="relative min-h-full">
            <img
              src={ui("record_bottom.webp")}
              alt="record bottom"
              className="absolute bottom-0 left-0 w-full pointer-events-none select-none"
              style={{ imageRendering: "pixelated" }}
            />

            <div className="relative z-10 flex flex-col">
              <TopBanner tab={tab} onChangeTab={changeTab} />
              <RecordButtons
                onByDate={() => {
                  setSearchParams({ tab }, { replace: true });
                  navigate("/record/by-date", {
                    state: { scope: tab } // "currentAnimal" | "allJourney"
                  });
                }}
                onByBook={() => {
                  setSearchParams({ tab }, { replace: true });
                  navigate("/record/by-book", {
                    state: { scope: tab } // "currentAnimal" | "allJourney"
                  });
                }}
              />
            </div>
          </div>
        </div>
      </PaperFrame>
    </div>
  );
}
