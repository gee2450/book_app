import { useRef } from "react";
import TextareaAutosize from "react-textarea-autosize";
import NineSliceBox from "@/shared/NineSliceBox";
import { ui } from "@/assets/images";
import { useT } from "@/shared/i18n";


type MemoPanelProps = {
  title?: string;
  placeholder?: string;
  value?: string;
  onChange?: (v: string) => void;
  className?: string;
  maxChars?: number;

  /** ✅ true면 읽기 전용(수정 불가) */
  readOnly?: boolean;

  /** ✅ 읽기 전용일 때 비어있으면 보여줄 문구 */
  emptyText?: string;

  /** ✅ 읽기 전용일 때도 카운터를 보여줄지 */
  showCounterWhenReadOnly?: boolean;
};

function MemoPanel({
  title: titleProp,
  placeholder: placeholderProp,
  value = "",
  onChange,
  className,
  maxChars = 300,
  readOnly = false,
  emptyText: emptyTextProp,
  showCounterWhenReadOnly = false,
}: MemoPanelProps) {
  const t = useT();
  const title = titleProp ?? t.memoPanel.title;
  const placeholder = placeholderProp ?? t.memoPanel.placeholder;
  const emptyText = emptyTextProp ?? t.common.noMemo;
  const composingRef = useRef(false);

  const clamp = (s: string) => (s.length > maxChars ? s.slice(0, maxChars) : s);

  const handleChange = (next: string) => {
    if (readOnly) return;
    if (composingRef.current) {
      onChange?.(next);
      return;
    }
    onChange?.(clamp(next));
  };

  const len = value.length;
  const showCounter = !readOnly || showCounterWhenReadOnly;

  return (
    <NineSliceBox
      frameUrl={ui('memo.webp')}
      slice="200 130 130 130"
      borderWidth="23px 20px"
      imageWidth="60px 30px 30px 30px"
      fill
      style={{ borderImageRepeat: "stretch" }}
      className={["relative isolate w-full overflow-visible", className]
        .filter(Boolean)
        .join(" ")}
    >
      {/* 🐾 발자국 — 맨 아래 */}
      <img
        src={ui('footprint.webp')}
        alt="footprint"
        className="pointer-events-none select-none absolute right-1 bottom-1 w-20 opacity-70 z-0"
      />

      <div className="relative z-10 flex flex-col gap-5.75">
        <div className="flex items-center h-6.5"> 
          {/* height = 60 - (border-top) - gap//2 */}
          <div className="font-black text-lg text-[#3B2A1A] leading-none">
            {title}
          </div>
        </div>

        {/* ✅ body */}
        <div className="relative">
          <TextareaAutosize
            aria-placeholder={emptyText}
            readOnly={readOnly}
            className={[
              "w-full",
              "bg-transparent",
              "outline-none resize-none",
              "text-base text-[#3B2A1A] placeholder:text-[#3B2A1A]/60",
              "overflow-y-auto overscroll-contain leading-relaxed",
            ].join(" ")}
            style={{ WebkitOverflowScrolling: "touch" }}
            minRows={3}
            maxRows={7}
            value={value}
            placeholder={placeholder}
            onChange={(e) => handleChange(e.target.value)}
            onCompositionStart={() => (composingRef.current = true)}
            onCompositionEnd={(e) => {
              composingRef.current = false;
              handleChange((e.target as HTMLTextAreaElement).value);
            }}
          />

          {showCounter && (
            <div className="pointer-events-none select-none absolute right-10 bottom-1 text-xs text-[#3B2A1A]/60">
              {Math.min(len, maxChars)}/{maxChars}
            </div>
          )}
        </div>
      </div>

      {/* 🖋️ 잉크 — 맨 위 */}
      <img
        src={ui('ink.webp')}
        alt="ink"
        className="pointer-events-none select-none absolute -right-2 -bottom-5 w-18 z-20"
      />
    </NineSliceBox>
  );
}

export default MemoPanel;
