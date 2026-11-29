import { useEffect, useState } from "react";

import { discardExpiredUndoSnapshot } from "@/features/backup";
import { initDb } from "@/shared/infra/db/initDb";
import { useT } from "@/shared/i18n";

type Props = {
  children: React.ReactNode;
};


export default function AppProviders({ children }: Props) {
  const t = useT();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;

    // 앱 준비를 기다리게 하지 않는다
    discardExpiredUndoSnapshot().catch((e) => console.error("discardExpiredUndoSnapshot failed", e));

    (async () => {
      try {
        await initDb();
      } catch (e) {
        console.error("initDb failed", e);
      } finally {
        if (!cancelled) setReady(true);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  if (!ready) {
    return (
      <div className="flex h-app-100 w-screen items-center justify-center bg-[#F8EAD8]">
        <div className="flex flex-col items-center gap-4">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-[#D4A574] border-t-[#8B6F47]"></div>
          <p className="text-sm text-[#8B6F47]">{t.common.loading}</p>
        </div>
      </div>
    );
  }
  return <>{children}</>;
}