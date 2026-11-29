import { FEEDBACK_EMAIL } from "@/shared/config/appInfo";
import { useT } from "@/shared/i18n";
import { pillClassName } from "@/shared";
import SettingsItem from "../../SettingsItem";
import { buildMailUrl, isMobileDevice } from "./mail";

export default function View() {
  const t = useT();
  const about = t.settings.about;
  const mobile = isMobileDevice();

  return (
    <SettingsItem
      label={about.feedback}
      control={
        <a
          // 누르는 순간의 정보로 채우도록 클릭할 때 주소를 만든다
          href={mobile ? `mailto:${FEEDBACK_EMAIL}` : "https://mail.google.com/"}
          target={mobile ? undefined : "_blank"}
          rel={mobile ? undefined : "noopener noreferrer"}
          onClick={(e) => {
            e.currentTarget.href = buildMailUrl(about, mobile);
          }}
          className={pillClassName()}
        >
          {about.feedbackMail}
        </a>
      }
      description={about.feedbackDescription}
    />
  );
}
