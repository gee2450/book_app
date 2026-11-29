import { useState } from "react";

import { Dialog, PillButton } from "@/shared";
import { useT } from "@/shared/i18n";
import { useResetAll } from "./useResetAll";

type Props = {
  onClose: () => void;
};

export default function ConfirmDialog({ onClose }: Props) {
  const t = useT();
  const { busy, message, backupFirst, reset } = useResetAll();
  const [typed, setTyped] = useState("");

  const keyword = t.settings.data.resetKeyword;
  const confirmed = typed.trim() === keyword;

  const handleReset = () => {
    if (confirmed) reset();
  };

  return (
    <Dialog
      title={t.settings.data.resetConfirmTitle}
      onClose={busy ? undefined : onClose}
      actions={
        <>
          <PillButton onClick={onClose} disabled={busy}>
            {t.common.cancel}
          </PillButton>
          <PillButton variant="danger" onClick={handleReset} disabled={busy || !confirmed}>
            {t.settings.data.resetButton}
          </PillButton>
        </>
      }
    >
      <p className="font-bold text-[#B43C32]">{t.settings.data.resetWarning}</p>

      <PillButton onClick={backupFirst} disabled={busy} className="mt-3 w-full">
        {t.settings.data.resetBackupFirst}
      </PillButton>
      {message && (
        <p
          role="status"
          className={`mt-1 text-sm font-bold ${message.error ? "text-[#B43C32]" : "text-[#4C342E]"}`}
        >
          {message.text}
        </p>
      )}

      <label htmlFor="reset-confirm" className="mt-4 block text-sm text-[#7A5A50]">
        {t.settings.data.resetTypeHint(keyword)}
      </label>
      <input
        id="reset-confirm"
        value={typed}
        onChange={(e) => setTyped(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") handleReset();
        }}
        placeholder={keyword}
        autoComplete="off"
        autoCapitalize="off"
        spellCheck={false}
        disabled={busy}
        className="
          mt-1 w-full rounded-xl border border-[#D9B8AC] bg-white/70
          px-3 py-2 text-base font-bold text-[#4C342E]
          outline-none focus:border-[#B43C32]
        "
      />
    </Dialog>
  );
}
