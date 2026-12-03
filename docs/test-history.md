# 플러그인 검증 이력

| 버전 | 검증 명령 | 결과 |
| --- | --- | --- |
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
