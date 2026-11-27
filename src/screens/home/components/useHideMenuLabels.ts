import { useLayoutEffect, useRef, useState, type RefObject } from "react";

/** 라벨 span의 top: 1px 보정 등으로 생기는 1~2px 오차는 넘침으로 보지 않는다 */
const TOLERANCE_PX = 2;

/**
 * 홈 메뉴 라벨(기록/도감/설정)을 숨길지 정한다.
 *
 * - 라벨을 보여도 공간이 충분하면 → 보여준다.
 * - 라벨 때문에 넘치지만, 라벨을 숨기면 스크롤 없이 들어가면 → 숨긴다.
 * - 라벨을 숨겨도 어차피 스크롤해야 하면 → 다시 보여준다.
 *
 * 홈 프레임 안쪽(#home-frame-content)은 캐릭터 영역([data-shrinkable])이 남는 높이를 흡수하므로,
 * "캐릭터 영역을 최소 높이로 줄였을 때 필요한 높이"를 계산해 판단한다.
 */
export function useHideMenuLabels(navRef: RefObject<HTMLElement | null>) {
  const [hideLabels, setHideLabels] = useState(false);
  const labelSpaceRef = useRef(0);

  useLayoutEffect(() => {
    const nav = navRef.current;
    const container = nav?.closest<HTMLElement>("#home-frame-content");
    if (!nav || !container) return;

    const measure = () => {
      // 라벨이 보이는 동안 라벨 높이 + 아이콘과의 간격을 기억해 둔다
      const label = nav.querySelector<HTMLElement>("[data-menu-label]");
      const labelShown = !!label && label.offsetHeight > 0;
      if (label && labelShown) {
        const gap = parseFloat(getComputedStyle(label.parentElement!).rowGap) || 0;
        labelSpaceRef.current = label.offsetHeight + gap;
      }
      const labelSpace = labelSpaceRef.current;

      // 캐릭터 영역이 최소 높이보다 커져 있다면 그만큼은 남는 공간이다
      const shrinkable = container.querySelector<HTMLElement>("[data-shrinkable]");
      const slack = shrinkable
        ? shrinkable.offsetHeight - (parseFloat(getComputedStyle(shrinkable).minHeight) || 0)
        : 0;

      const required = container.scrollHeight - Math.max(slack, 0);
      const requiredWithLabels = required + (labelShown ? 0 : labelSpace);
      const available = container.clientHeight + TOLERANCE_PX;

      setHideLabels(
        requiredWithLabels > available &&
          requiredWithLabels - labelSpace <= available,
      );
    };

    const observer = new ResizeObserver(measure);
    observer.observe(container);
    Array.from(container.children).forEach((child) => observer.observe(child));
    measure();

    return () => observer.disconnect();
  }, [navRef]);

  return hideLabels;
}
