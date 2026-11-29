import { useCallback } from "react";
import { useNavigate } from "react-router";

/** 앱 안에서 돌아갈 이전 화면이 있는지 (react-router가 history.state.idx에 위치를 기록함) */
export function hasAppHistory() {
  return ((window.history.state as { idx?: number } | null)?.idx ?? 0) > 0;
}

/**
 * 뒤로가기. 이전 화면이 없으면(주소로 바로 들어온 경우) fallback 화면으로 간다.
 * navigate(-1)만 쓰면 이전 기록이 없을 때 앱 밖으로 나가버린다.
 */
export function useGoBack(fallback: string) {
  const navigate = useNavigate();

  return useCallback(() => {
    if (hasAppHistory()) navigate(-1);
    else navigate(fallback, { replace: true });
  }, [navigate, fallback]);
}
