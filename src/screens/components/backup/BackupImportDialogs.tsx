import { AnimatePresence } from "motion/react";

import type { BackupImportState } from "@/features/backup";
import { getLocale, useT } from "@/shared/i18n";
import { Dialog, INSET_PANEL_CLASS, PillButton } from "@/shared";

type Props = {
  state: BackupImportState;
  hideOverwriteNotice?: boolean;
};

function formatBackupDate(iso: string) {
  return new Intl.DateTimeFormat(getLocale(), { dateStyle: "long", timeStyle: "short" }).format(
    new Date(iso),
  );
}

export default function BackupImportDialogs({ state, hideOverwriteNotice = false }: Props) {
  const t = useT();
  const { inputRef, dialog, busy, selectFile, confirmImport, close } = state;

  return (
    <>
      <input
        ref={inputRef}
        type="file"
        accept="application/json,.json"
        className="hidden"
        onChange={(e) => selectFile(e.target.files?.[0])}
      />

      <AnimatePresence>
        {dialog?.kind === "confirm" && (
          <Dialog
            key="confirm"
            title={t.settings.data.importConfirmTitle}
            onClose={busy ? undefined : close}
            actions={
              <>
                <PillButton onClick={close} disabled={busy}>
                  {t.common.cancel}
                </PillButton>
                <PillButton
                  variant="primary"
                  onClick={() => confirmImport(dialog.backup)}
                  disabled={busy}
                >
                  {busy ? t.settings.data.importing : t.settings.data.importConfirm}
                </PillButton>
              </>
            }
          >
            <dl className={`grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 rounded-xl px-4 py-3 ${INSET_PANEL_CLASS}`}>
              <dt className="text-[#7A5A50]">{t.settings.data.importBackupDate}</dt>
              <dd className="font-bold">{formatBackupDate(dialog.backup.exportedAt)}</dd>
              <dt className="text-[#7A5A50]">{t.settings.data.importRecordCount}</dt>
              <dd className="font-bold">
                {t.settings.data.recordCount(dialog.backup.data.tables.records.length)}
              </dd>
            </dl>
            {!hideOverwriteNotice && (
              <>
                <p className="mt-3 font-bold text-[#B43C32]">{t.settings.data.importOverwrite}</p>
                <p className="mt-1 text-sm text-[#7A5A50]">{t.settings.data.importOverwriteNote}</p>
              </>
            )}
          </Dialog>
        )}

        {dialog?.kind === "error" && (
          <Dialog
            key="error"
            title={t.settings.data.importErrorTitle}
            onClose={close}
            actions={
              <PillButton variant="primary" onClick={close}>
                {t.settings.data.ok}
              </PillButton>
            }
          >
            <p>
              {dialog.reason === "importFailed"
                ? t.settings.data.importFailed
                : t.settings.data.importError[dialog.reason]}
            </p>
          </Dialog>
        )}
      </AnimatePresence>
    </>
  );
}
