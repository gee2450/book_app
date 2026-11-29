/**
 * `npm run test`(test 모드)는 폰 확인용 개발 서버라, 실제 사용자처럼 DEV 도구를 끈다.
 * MODE는 빌드할 때 글자로 바뀌므로 배포 빌드에서는 dev 코드가 번들에서 빠진다.
 */
export const IS_DEV_TOOLS = import.meta.env.MODE === "development";
