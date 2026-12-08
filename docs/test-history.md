# 플러그인 검증 이력

| 버전 | 검증 명령 | 결과 |
| --- | --- | --- |
| `0.13.25` | `node --test "tests/*.test.mjs"` | 101개 통과, 실패 0개 |
| `0.13.25` | `node tools/pack-web.mjs` | 웹 ZIP 3개·Markdown 생성, 근거 없는 동의·반대 금지 및 오프너 금지 반영 |
| `0.13.24` | `node --test "tests/*.test.mjs"` | 101개 통과, 실패 0개 |
| `0.13.24` | `node tools/pack-web.mjs` | 웹 ZIP 3개·Markdown 생성, 무조건 동의·반대 금지 규칙 반영 |
| `0.13.23` | `node --test "tests/*.test.mjs"` | 101개 통과, 실패 0개 |
| `0.13.23` | `node tools/pack-web.mjs` | 웹 ZIP 3개·Markdown 생성, 안정 참조 링크 반영 |
| `0.13.22` | `node --test "tests/*.test.mjs"` | 101개 통과, 실패 0개 |
| `0.13.22` | `node tools/pack-web.mjs` | 웹 ZIP 3개·Markdown 생성, 루프 표현 수정 반영 |
| `0.13.21` | `node --test "tests/*.test.mjs"` | 101개 통과, 실패 0개 |
| `0.13.21` | `node tools/pack-web.mjs` | 웹 ZIP 3개·Markdown 생성, Anthropic 지침 참조 규칙 포함 |
| `0.13.20` (`7326e0c`) | `node --test "tests/*.test.mjs"` | 101개 통과. 18개 밑줄 별칭의 스킬 연결, 인자 전달, 일반 문장 제외 확인 |
| `0.13.20` (`7326e0c`) | `node tools/pack-web.mjs --out <검증 폴더>` | 웹 스킬 지침, 현황표, 단일 Markdown에 밑줄 별칭 18개와 기존 학습 별칭 5개 포함 확인 |
| `0.13.20` | 저장소 루트에서 `node --test "tests/*.test.mjs"` | 98개 통과, 실패 0개 |
| `0.13.20` | `node tools/install-opencode.mjs --check` | 기존 로컬 라우터와 스킬 경로 확인 |
| `0.13.20` | `agy plugin validate ./plugins/my` | Antigravity CLI 1.5.11에서 스킬 18개, 규칙 3개, 훅 1개 인식. 오류 0개, Claude·Codex용 훅 파일 경고 1개 |
| `0.13.20` | 임시 작업 폴더에서 `agy -p '마이 플러그인 현황' --print-timeout 35s` | 35초 제한으로 응답 완료 미확인 |
| `0.13.20` | `node tools/pack-web.mjs` | 웹 ZIP 3개·Markdown 생성, OpenCode 어댑터는 웹 패키지에 미포함 |
| `0.13.18` | GitHub `main` 새 복제본에서 `node --test "tests/*.test.mjs"` | 85개 통과, 실패 0개 |
| `0.13.18` | GitHub `main` 새 복제본에서 `node tools/pack-web.mjs` | 웹 ZIP 3개와 단일 Markdown판이 기존 생성물과 해시 일치 |
| `0.13.0` | `node --test "tests/*.test.mjs"` | 85개 통과, 실패 0개 |
| `0.13.0` | `claude plugin validate plugins/my` | 매니페스트 검증 통과 |
| `0.11.9` | `node --test "tests/*.test.mjs"` | 90개 통과, 실패 0개 |
| `0.11.9` | `claude plugin validate plugins/my` | 매니페스트 검증 통과 |
| `0.11.8` | `node --test "tests/*.test.mjs"` | 97개 통과, 실패 0개 |
| `0.11.8` | `claude plugin validate plugins/my` | 매니페스트 검증 통과 |
| `0.11.7` | `node --test "tests/*.test.mjs"` | 95개 통과, 실패 0개 |
| `0.11.7` | `claude plugin validate plugins/my` | 매니페스트 검증 통과 |
| `0.11.7` | 격리된 Codex에서 로컬 마켓플레이스 등록 및 `codex plugin add my@my` | 테스트 파일 0개, 현황 스크립트 실행 확인 |
