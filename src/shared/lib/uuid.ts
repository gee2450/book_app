/** 브라우저 표준 UUID (HTTPS/localhost에서 항상 사용 가능) */
export function uuid(): string {
  return crypto.randomUUID();
}
