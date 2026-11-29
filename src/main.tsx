import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import './index.css';
import App from './app/App.tsx'

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { IS_DEV_TOOLS } from "@/shared/config/env";

/**
 * 화면 높이 기준값(--app-vh = 화면 높이의 1%, px)
 *
 * 입력창에 포커스가 있는 동안(= 가상 키보드가 열린 동안)은 갱신하지 않는다.
 * 구버전 안드로이드 WebView(네이버 앱 등)는 키보드가 열리면 화면 높이 자체가 줄어들어
 * 레이아웃이 작은 화면용으로 바뀌기 때문에, 키보드가 열리기 전 높이로 고정해 둔다.
 * 높이에 따라 달라지는 크기는 vh/svh/dvh 대신 모두 var(--app-vh)로 계산한다.
 */
function isEditing() {
  const el = document.activeElement as HTMLElement | null;
  return !!el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.isContentEditable);
}

function updateViewportHeight() {
  if (isEditing()) return;
  document.documentElement.style.setProperty("--app-vh", `${window.innerHeight * 0.01}px`);
}

updateViewportHeight();
window.addEventListener("resize", updateViewportHeight);

/**
 * 홈 화면 앱으로 켜지면 항상 "/"(StartGate)부터 시작한다.
 * (iOS는 바로가기에 start_url 대신 그때 보던 URL을 저장하기도 함)
 */
function isStandalone() {
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    (navigator as Navigator & { standalone?: boolean }).standalone === true
  );
}

if (isStandalone() && window.location.pathname !== "/") {
  window.history.replaceState(null, "", "/");
}

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      refetchOnMount: false,
      refetchOnWindowFocus: false,
      refetchOnReconnect: false,
    },
  },
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <App />
      {IS_DEV_TOOLS && (<ReactQueryDevtools initialIsOpen={true} />)}
    </QueryClientProvider>
  </StrictMode>
  ,
)
