import UnsupportedScreen from "@/screens/unsupported";
import { useEffect, useState } from "react";

/**
 * 이보다 작으면 안내 화면을 보여준다.
 * 그 위로는 각 화면이 줄어들거나 안쪽 스크롤로 대응한다.
 */
const MIN_WIDTH = 320;
const MIN_HEIGHT = 480;

function getScreenStatus() {
  const root = document.getElementById("root");

  if (!root) {
    return {
      widthTooSmall: false,
      heightTooSmall: false,
    };
  }

  // standalone 모드의 safe-area 여백(#root padding)은 빼고 실제로 쓸 수 있는 높이로 판단한다
  const style = getComputedStyle(root);
  const contentHeight =
    root.clientHeight -
    parseFloat(style.paddingTop) -
    parseFloat(style.paddingBottom);

  return {
    widthTooSmall: root.clientWidth < MIN_WIDTH,
    heightTooSmall: contentHeight < MIN_HEIGHT,
  };
}

function ScreenSizeGate({ children }: { children: React.ReactNode }) {
  const [screenStatus, setScreenStatus] = useState({
    widthTooSmall: false,
    heightTooSmall: false,
  });

  useEffect(() => {
    const handleResize = () => {
      setScreenStatus(getScreenStatus());
    };

    handleResize();

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const { widthTooSmall, heightTooSmall } = screenStatus;

  if (widthTooSmall || heightTooSmall) {
    return (
      <UnsupportedScreen
        widthTooSmall={widthTooSmall}
        heightTooSmall={heightTooSmall}
      />
    );
  }

  return <>{children}</>;
}

export default ScreenSizeGate;