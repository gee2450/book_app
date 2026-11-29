import { ui } from "@/assets/images";
import type { TabId } from "../Record";
import { useT } from "@/shared/i18n";

type Props = {
  tab: TabId;
  onChangeTab: (v: TabId) => void;
};

function TopBanner({ tab, onChangeTab }: Props) {
  const t = useT();
  const subtitle = t.record.subtitle;

  return (
    <div className="relative w-full">
      <img
        src={ui("record_top.webp")}
        alt="record top"
        className="w-full pointer-events-none select-none mt-18"
        style={{ imageRendering: "pixelated" }}
      />

      <div className="absolute inset-0 flex flex-col items-center px-6">
        <div className="w-full max-w-105 mt-2">
          <RecordTabs value={tab} onChange={onChangeTab} />
        </div>

        <div className="w-full max-w-105 mt-10 text-center text-[#3B2A1A]">
          <div className="text-2xl font-black leading-tight whitespace-pre-line">
            {subtitle}
          </div>
        </div>
      </div>
    </div>
  );
}

const TABS: {
  id: TabId;
  labelKey: "tabCurrent" | "tabAll";
  icon: string;
  iconClass: string;
  activeIconClass?: string;
}[] = [
  { id: "currentAnimal", labelKey: "tabCurrent", icon: ui("fox_icon.webp"), iconClass: "h-5" },
  {
    id: "allJourney",
    labelKey: "tabAll",
    icon: ui("footprint.webp"),
    iconClass: "h-4",
    // 원본이 연한 베이지라 꿀색 버튼 위에서는 묻혀서 갈색으로 진하게
    activeIconClass: "brightness-50 sepia",
  },
];

/**
 * 탭(이번 여우 / 전체 여행)
 * 아래 기록 버튼과 같은 양피지 판 위를 꿀색 버튼이 미끄러지듯 옮겨 다닌다.
 */
function RecordTabs({
  value,
  onChange,
}: {
  value: TabId;
  onChange: (v: TabId) => void;
}) {
  const messages = useT();
  const activeIndex = Math.max(0, TABS.findIndex((t) => t.id === value));

  return (
    <div
      role="tablist"
      className={[
        "relative flex w-full p-1",
        // 아래 기록 버튼(record_button) 안쪽처럼 가운데가 밝은 양피지
        "rounded-full bg-[radial-gradient(ellipse_at_center,#FEF8E6_35%,#FAE2BF)]",
        // 외곽선 없이 안으로 살짝 파인 홈처럼: 안쪽 그림자 + 연한 금빛 테두리 + 아래쪽 밝은 하이라이트
        "shadow-[inset_0_2px_5px_rgba(95,44,4,0.32),inset_0_0_0_1px_rgba(176,122,58,0.3),0_1px_0_rgba(255,255,255,0.7)]",
      ].join(" ")}
    >
      {/* 움직이는 금색 버튼 */}
      <div
        aria-hidden
        className={[
          "absolute top-1 bottom-1 left-1 w-[calc(50%-4px)]",
          // 기록 버튼 액자의 금색을 닮은 꿀색. 위는 밝고 아래는 음영이 있어 살짝 도드라져 보인다
          "rounded-full",
          "bg-[linear-gradient(#F3CB84,#E0A850)]",
          "shadow-[inset_0_1px_0_rgba(255,245,220,0.8),inset_0_-2px_0_rgba(142,88,33,0.35),0_1px_3px_rgba(95,44,4,0.3)]",
          "transition-transform duration-300 ease-[cubic-bezier(0.34,1.2,0.64,1)] motion-reduce:transition-none",
        ].join(" ")}
        style={{ transform: `translateX(${activeIndex * 100}%)` }}
      />

      {TABS.map((t) => {
        const active = t.id === value;
        return (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(t.id)}
            className={[
              "relative z-10 flex flex-1 items-center justify-center gap-1.5 py-2",
              // 오른쪽 글자가 왼쪽 아이콘보다 무거워 보여서, 눈에 가운데로 보이도록 묶음을 왼쪽으로 2px 옮긴다
              "pr-1",
              "text-base font-black transition-[color,transform] duration-200 active:scale-95",
              active ? "text-[#3B2A1A]" : "text-[#5F2C04]/65",
            ].join(" ")}
            style={{ WebkitTapHighlightColor: "transparent" }}
          >
            <img
              src={t.icon}
              alt=""
              className={[
                t.iconClass,
                "w-auto transition-[filter,opacity] duration-200",
                active ? (t.activeIconClass ?? "") : "opacity-60 grayscale",
              ].join(" ")}
              draggable={false}
            />
            {messages.record[t.labelKey]}
          </button>
        );
      })}
    </div>
  );
}

export default TopBanner;