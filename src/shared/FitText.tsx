import { useLayoutEffect, useRef, useState } from "react";

type Props = {
  /** 기본 문구 */
  full: string;
  /** 한 줄에 다 안 들어갈 때 대신 보여줄 짧은 문구 */
  short: string;
  className?: string;
};

/**
 * 한 줄 문구. 칸이 좁아 full이 넘치면 short로 바꿔 보여준다.
 * 화면 크기·언어가 바뀌면 다시 잰다.
 */
export default function FitText({ full, short, className }: Props) {
  const boxRef = useRef<HTMLDivElement>(null);
  const measureRef = useRef<HTMLDivElement>(null);
  const [useShort, setUseShort] = useState(false);

  useLayoutEffect(() => {
    const box = boxRef.current;
    const measure = measureRef.current;
    if (!box || !measure) return;

    const check = () => setUseShort(measure.offsetWidth > box.clientWidth);
    check();

    const observer = new ResizeObserver(check);
    observer.observe(box);
    return () => observer.disconnect();
  }, [full]);

  // span이 아니라 div를 쓴다: index.css의 `body span { position: relative }`가
  // Tailwind의 absolute를 덮어써서, 숨긴 복사본이 글자 옆에 자리를 차지해 버린다.
  return (
    <div
      ref={boxRef}
      className={["relative w-full overflow-hidden whitespace-nowrap", className]
        .filter(Boolean)
        .join(" ")}
    >
      {useShort ? short : full}

      {/* full의 실제 폭을 재기 위한 보이지 않는 복사본 */}
      <div
        ref={measureRef}
        aria-hidden
        className="invisible absolute left-0 top-0 w-max whitespace-nowrap"
      >
        {full}
      </div>
    </div>
  );
}
