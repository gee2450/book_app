import { APP_VERSION, FEEDBACK_EMAIL } from "@/shared/config/appInfo";
import { getLanguage, type Messages } from "@/shared/i18n";

function isInstalledApp() {
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    (navigator as Navigator & { standalone?: boolean }).standalone === true
  );
}

function buildDeviceInfo(t: Messages["settings"]["about"]) {
  return [
    `${t.infoVersion}: v${APP_VERSION}`,
    `${t.infoLanguage}: ${getLanguage()} (${navigator.language})`,
    `${t.infoBrowser}: ${navigator.userAgent}`,
    `${t.infoScreen}: ${window.screen.width}×${window.screen.height} @${window.devicePixelRatio}x`,
    `${t.infoInstalled}: ${isInstalledApp() ? t.yes : t.no}`,
  ].join("\n");
}

/** 폰은 메일 앱이 거의 항상 있지만, 데스크톱은 메일 앱이 연결돼 있지 않은 경우가 많아서 Gmail 웹으로 연다 */
export function isMobileDevice() {
  const uaData = (navigator as Navigator & { userAgentData?: { mobile?: boolean } }).userAgentData;
  if (uaData?.mobile) return true;
  if (/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)) return true;
  // iPadOS는 맥처럼 보이므로 터치 지원으로 구분한다
  return /Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1;
}

export function buildMailUrl(t: Messages["settings"]["about"], mobile: boolean) {
  const subject = t.mailSubject(APP_VERSION);
  const body = t.mailBody(buildDeviceInfo(t));

  if (mobile) {
    return `mailto:${FEEDBACK_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  const params = new URLSearchParams({ view: "cm", fs: "1", to: FEEDBACK_EMAIL, su: subject, body });
  return `https://mail.google.com/mail/?${params}`;
}
