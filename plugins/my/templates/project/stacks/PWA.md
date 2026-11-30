### PWA (`{{root}}`)

- 생성 도구: `pnpm create vite . --template react-ts`. 생성된 `package.json`을 읽고 실제 스크립트를 아래 표에 반영한다.
- 서비스 워커가 필요하면 `vite-plugin-pwa`를 설치하고 기존 Vite 설정의 플러그인 배열에 등록한다. 그 뒤 프로덕션 빌드에서 웹 매니페스트와 서비스 워커가 생성되는지 확인한다.
- API 타입 생성이 필요하면 서버에서 `{{contracts}}/openapi.json`을 먼저 생성한다. OpenAPI 타입 생성기와 호환되는 TypeScript 버전을 확인하고, 앱의 버전과 다르면 생성 도구를 별도 환경에서 실행한다.
- Vitest·Playwright는 기능에 필요한 테스트를 작성할 때 선택한다. Playwright를 사용한다면 브라우저를 준비하고 프로젝트에서 실제 검증할 명령을 표에 추가한다.

| 명령 | 실행 위치 | 명령어 |
|---|---|---|
| 설치 | `{{root}}` | `pnpm install` |
| 실행 | `{{root}}` | `pnpm dev` |
| lint | `{{root}}` | `pnpm lint` |
| 타입 검사 | `{{root}}` | `pnpm exec tsc -b --noEmit` |
| 빌드 | `{{root}}` | `pnpm build` |
