import { useRef, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";

import { importBackup, readBackupFile } from "../actions/importBackup";
import { BackupError, type BackupErrorReason, type ParsedBackup } from "../model";

export type BackupImportFailure = BackupErrorReason | "importFailed";

export type BackupImportDialog =
  | { kind: "confirm"; backup: ParsedBackup }
  | { kind: "error"; reason: BackupImportFailure }
  | null;

type Options = {
  onImported?: () => void;
};

export function useBackupImport({ onImported }: Options = {}) {
  const qc = useQueryClient();
  const inputRef = useRef<HTMLInputElement>(null);

  const [dialog, setDialog] = useState<BackupImportDialog>(null);
  const [busy, setBusy] = useState(false);

  const pickFile = () => inputRef.current?.click();

  const selectFile = async (file: File | undefined) => {
    // 같은 파일을 다시 골라도 onChange가 불리도록 비워 둔다
    if (inputRef.current) inputRef.current.value = "";
    if (!file) return;

    try {
      setDialog({ kind: "confirm", backup: await readBackupFile(file) });
    } catch (e) {
      if (!(e instanceof BackupError)) console.error("readBackupFile failed", e);
      setDialog({ kind: "error", reason: e instanceof BackupError ? e.reason : "notJson" });
    }
  };

  const confirmImport = async (backup: ParsedBackup) => {
    setBusy(true);
    try {
      await importBackup(backup);
      await qc.resetQueries();
      setDialog(null);
      onImported?.();
    } catch (e) {
      console.error("importBackup failed", e);
      setDialog({ kind: "error", reason: "importFailed" });
    } finally {
      setBusy(false);
    }
  };

  const close = () => setDialog(null);

  return { inputRef, dialog, busy, pickFile, selectFile, confirmImport, close };
}

export type BackupImportState = ReturnType<typeof useBackupImport>;
