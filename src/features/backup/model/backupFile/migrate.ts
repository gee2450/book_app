import { BACKUP_SCHEMA_VERSION } from "./format";

/**
 * key = 변환 전 버전. MIGRATIONS[1]은 v1 data를 v2 data로 바꾼다.
 * 예)
 *   1: (data) => {
 *     const d = data as V1Data;
 *     return { ...d, tables: { ...d.tables, records: d.tables.records.map(...) } };
 *   },
 */
const MIGRATIONS: Record<number, (data: unknown) => unknown> = {};

export function migrate(data: unknown, fromVersion: number): unknown {
  let current = data;
  for (let v = fromVersion; v < BACKUP_SCHEMA_VERSION; v++) {
    const step = MIGRATIONS[v];
    if (!step) throw new Error(`backup migration v${v} → v${v + 1} is missing`);
    current = step(current);
  }
  return current;
}
