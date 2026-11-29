import { FrameBox } from "@/screens/components";
import { useEffect } from "react";
import TextareaAutosize from "react-textarea-autosize";
import { useT } from "@/shared/i18n";

type NameMessage = {
  type: "error" | "warning" | "info";
  text: string;
};

type Props = {
  value: string;
  maxLength?: number;
  placeholder?: string;
  message?: NameMessage | null;
  onChange: (value: string) => void;
  onValidChange?: (isValid: boolean) => void;
};

export default function NameInput({
  value,
  maxLength = 10,
  placeholder: placeholderProp,
  message,
  onChange,
  onValidChange,
}: Props) {
  const t = useT();
  const placeholder = placeholderProp ?? t.prologue.namePlaceholder;
  const sanitize = (text: string) => {
    return text.replace(/[^A-Za-z가-힣]/g, "").slice(0, maxLength);
  };

  const trimmed = value.trim();
  const sanitized = sanitize(trimmed);

  const isEmpty = trimmed.length === 0;
  const hasOnlyValidChar = trimmed === sanitized;
  const isWithinMaxLength = sanitized.length <= maxLength;
  const isValid = !isEmpty && hasOnlyValidChar && isWithinMaxLength;

  useEffect(() => {
    onValidChange?.(isValid);
  }, [isValid, onValidChange]);

  const effectiveMessage: NameMessage | null =
    message ??
    (isEmpty
      ? {
        type: "error",
        text: t.prologue.nameEmpty,
      }
      : !hasOnlyValidChar
        ? {
          type: "error",
          text: t.prologue.nameInvalidChar,
        }
        : !isWithinMaxLength
          ? {
            type: "error",
            text: t.prologue.nameTooLong(maxLength),
          }
          : {
            type: "info",
            text: t.prologue.nameCannotChange,
          });

  const messageColor = (() => {
    switch (effectiveMessage?.type) {
    case "error":
      return "text-red-600";
    case "warning":
      return "text-amber-600";
    case "info":
      return "text-[#3B2A1A]/60";
    default:
      return "text-[#3B2A1A]/60";
    }
  })();

  return (
    <FrameBox className="w-full px-3" style={{ minHeight: "60px" }}>
      <div className="flex flex-col gap-1.5">
        <TextareaAutosize
          value={value}
          placeholder={placeholder}
          maxRows={1}
          onChange={(e) => {
            onChange(e.target.value);
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
            }
          }}
          className={[
            "w-full bg-transparent text-center",
            "outline-none resize-none overflow-hidden",
            "text-[20px] leading-none",
            "text-[#3B2A1A] placeholder:text-[#3B2A1A]/45",
          ].join(" ")}
        />

        <div className="flex items-start justify-between min-h-4">
          <div className={`text-xs ${messageColor}`}>
            {effectiveMessage?.text}
          </div>

          <div className="text-xs text-[#3B2A1A]/60">
            {Math.min(trimmed.length, maxLength)}/{maxLength}
          </div>
        </div>
      </div>
    </FrameBox>
  );
}