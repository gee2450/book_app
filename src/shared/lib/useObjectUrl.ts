import { useEffect, useMemo } from "react";

type Entry = {
  url: string;
  refs: number;
  revokeTimer?: number;
};

/**
 * Blob별 object URL을 공유하는 참조 카운트 캐시.
 * - 같은 Blob을 여러 컴포넌트가 보여줘도 URL은 하나만 만든다.
 * - StrictMode의 mount → unmount → mount 에서도 URL이 해제됐다가 다시 쓰이는 일이 없다.
 * - 마지막 사용처가 사라지면 그때 revoke 해서 메모리를 돌려준다.
 */
const cache = new Map<Blob, Entry>();

function getEntry(blob: Blob): Entry {
  let entry = cache.get(blob);
  if (!entry) {
    entry = { url: URL.createObjectURL(blob), refs: 0 };
    cache.set(blob, entry);
  }
  return entry;
}

export function useObjectUrl(file?: Blob | null) {
  const url = useMemo(() => (file ? getEntry(file).url : null), [file]);

  useEffect(() => {
    if (!file) return;

    const entry = getEntry(file);
    entry.refs += 1;
    window.clearTimeout(entry.revokeTimer);

    return () => {
      entry.refs -= 1;
      if (entry.refs > 0) return;

      entry.revokeTimer = window.setTimeout(() => {
        if (entry.refs > 0) return;
        URL.revokeObjectURL(entry.url);
        cache.delete(file);
      }, 0);
    };
  }, [file]);

  return url;
}
