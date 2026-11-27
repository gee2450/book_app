import ButtonFrame from "./ButtonFrame";
import { ui } from "@/assets/images";

type FeedButtonProps = {
  text: string;
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
};

function FeedButton({
  text,
  onClick,
  disabled = false,
  className,
}: FeedButtonProps) {
  return (
    <ButtonFrame
      onClick={onClick}
      disabled={disabled}
      className={["feed-button", className].filter(Boolean).join(" ")}
      contentClassName="gap-2 font-bold"
    >
      <img
        src={ui("fox_icon.webp")}
        alt=""
        aria-hidden="true"
        className="feed-button-icon -translate-y-0.5 shrink-0"
        draggable={false}
      />
      <span className="feed-button-text -translate-y-0.5">{text}</span>
    </ButtonFrame>
  );
}

export default FeedButton;