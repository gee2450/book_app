import { useEffect, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";

import { getUndoSnapshot, undoImport, UNDO_WINDOW_MS } from "@/features/backup";

export type UndoResult = "done" | "expired" | "failed";

export function useUndoImport() {
  const qc = useQueryClient();
  const [undoUntil, setUndoUntil] = useState<number | null>(null);
  const [undoing, setUndoing] = useState(false);

  // 화면에 다시 들어왔을 때도, 시간이 남아 있으면 되돌리기를 보여준다
  useEffect(() => {
    let cancelled = false;
    getUndoSnapshot().then((snapshot) => {
      if (!cancelled && snapshot) setUndoUntil(snapshot.createdAt + UNDO_WINDOW_MS);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (undoUntil === null) return;
    const timer = setTimeout(() => setUndoUntil(null), Math.max(0, undoUntil - Date.now()));
    return () => clearTimeout(timer);
  }, [undoUntil]);

  const startUndoWindow = () => setUndoUntil(Date.now() + UNDO_WINDOW_MS);

  const undo = async (): Promise<UndoResult> => {
    setUndoing(true);
    try {
      const undone = await undoImport();
      if (undone) await qc.resetQueries();
      setUndoUntil(null);
      return undone ? "done" : "expired";
    } catch (e) {
      console.error("undoImport failed", e);
      return "failed";
    } finally {
      setUndoing(false);
    }
  };

  return { canUndo: undoUntil !== null, undoing, startUndoWindow, undo };
}
