# my

`my`는 AI 코딩 도구에서 작업 인계, 코드·논문 학습, 프로젝트 진행, 도구 설정 동기화를 돕는 플러그인입니다. GitHub의 `mykim711231/my`에서 설치할 수 있으며, 자신의 작업 방식에 맞게 개선하려면 자기 계정에 포크하면 됩니다.

이 체크아웃의 플러그인 버전은 **0.13.25**입니다. [버전별 변경 이력](plugins/my/CHANGELOG.md)

## 설치하고 시작하기

쓰는 곳의 가이드를 따라 설치한 뒤, 새 세션에서 "설치 확인" 칸의 입력으로 버전과 전체 키워드가 나오는지 봅니다. "`마이` 키워드" 칸이 자동이 아닌 곳에서는 스킬 이름으로 부르거나 모델이 키워드 표를 보고 고릅니다.

### 데스크탑

| 앱 | 설치 방식 | 설치 확인 | `마이` 키워드 | 가이드 |
| --- | --- | --- | --- | --- |
| Claude (Code 탭) | 앱에서 마켓플레이스 추가 후 설치 | `마이 플러그인 현황` | 자동(훅) | [Claude 데스크탑](docs/Plugin-사용법/claude-desktop.md) |
| ChatGPT (Codex) | 마켓플레이스 등록 후 앱에서 설치 | `my:plugin-status` | CLI `/hooks` 승인 후 자동 | [ChatGPT 데스크탑](docs/Plugin-사용법/chatgpt-desktop.md) |
| OpenCode | 저장소 복제 후 `tools/install-opencode.mjs`로 자동 라우팅·스킬 등록 | `마이 작업 시작` 또는 `@plugin-status` | 자동(어댑터) | [OpenCode](docs/Plugin-사용법/opencode-desktop.md) |

OpenCode는 설치 도구가 전역 `opencode.json`의 `skills.paths`와 키워드 라우팅 어댑터(`plugin` 또는 `plugins`)를 함께 등록한다. 복제한 저장소에서 실행한다.

```powershell
git clone https://github.com/mykim711231/my.git
cd my
node tools/install-opencode.mjs
```

- 프로젝트에만 설치: `node tools/install-opencode.mjs --project`
- 변경 미리보기: `--dry-run`, 등록 확인: `--check`, 제거: `--uninstall`
- 설치 후 OpenCode를 완전히 종료하고 다시 연다. 새 대화에서 `마이 작업 시작`을 입력하면 어댑터가 `work-start` 스킬로 라우팅한다.
- 수동으로 `opencode.json`을 고치려면 [OpenCode 가이드](docs/Plugin-사용법/opencode-desktop.md)의 수동 등록 절을 따른다.

### CLI

| 도구 | 설치 방식 | 설치 확인 | `마이` 키워드 | 가이드 |
| --- | --- | --- | --- | --- |
| Claude Code | 마켓플레이스 명령 (아래) | `마이 플러그인 현황` | 자동(훅) | [Claude Code CLI](docs/Plugin-사용법/claude-code.md) |
| Codex | 마켓플레이스 명령 (아래) | `my:plugin-status` | `/hooks` 승인 후 자동 | [Codex CLI](docs/Plugin-사용법/codex.md) |
| OpenCode | 데스크탑과 같은 설치 도구 | `마이 작업 시작` 또는 `@plugin-status` | 자동(어댑터) | [OpenCode](docs/Plugin-사용법/opencode-desktop.md) |
| Antigravity CLI | `agy plugin install ./plugins/my` | `마이 플러그인 현황` | 플러그인 훅 활성화 후 자동 | [Antigravity CLI](docs/Plugin-사용법/antigravity-cli.md) |

Claude Code CLI:

```powershell
claude plugin marketplace add mykim711231/my
claude plugin install my@my
```

Codex CLI:

```powershell
codex plugin marketplace add mykim711231/my
codex plugin add my@my
```

### 웹

| 서비스 | 설치 방식 | 설치 확인 | `마이` 키워드 | 가이드 |
| --- | --- | --- | --- | --- |
| claude.ai | `my-claude-plugin.zip`을 플러그인으로 업로드하거나 `my-skill.zip`을 스킬로 업로드 | `마이 플러그인 현황` | 모델이 표로 판단 | [claude.ai](docs/Plugin-사용법/web-claude.md) |
| ChatGPT | `my-chatgpt-plugin.zip`을 새 플러그인으로 업로드 | 입력창에서 `my`를 선택하고 `마이 플러그인 현황` | 모델이 표로 판단 | [ChatGPT](docs/Plugin-사용법/web-chatgpt.md) |
| Gemini | `dist/web/my/` 폴더를 스킬로 업로드 | `마이 플러그인 현황` | 모델이 표로 판단 | [Gemini](docs/Plugin-사용법/web-gemini.md) |

웹 채팅에서는 결과를 화면과 Markdown으로 받습니다. `마이 작업 종료`로 받은 인계 파일을 새 대화에 첨부하고 `마이 작업 시작`으로 계속할 수 있습니다. 키워드 18개 중 17개를 채팅 모드에서 쓸 수 있습니다. `마이 플러그인 개선`은 로컬 전용입니다.

저장소 루트에서 아래 명령으로 현재 체크아웃 기준의 웹 패키지를 `dist/web/`에 만듭니다. 업데이트할 때는 최신 소스를 받은 뒤 패키지를 다시 만들고 사용하는 서비스에서 업로드 파일을 교체합니다. [웹 패키지 업데이트 가이드](docs/Plugin-사용법/README.md)

```powershell
node tools/pack-web.mjs
```

| 생성물 | 사용처 |
| --- | --- |
| `my-chatgpt-plugin.zip` | ChatGPT 웹의 **새 플러그인** 화면 |
| `my-claude-plugin.zip` | Claude 웹의 **내 플러그인 → 플러그인 업로드** 화면 |
| `my/` | Gemini 웹의 **스킬 → 만들기 → 업로드** 화면에 폴더째 선택 |
| `my-skill.zip` | Claude 웹의 **Customize → Skills → Upload a skill** 화면 |
| `my-onefile.md` | 프로젝트·Gem 지침 또는 대화 첨부 |

0.13.25는 근거 없는 동의·반대 금지와 '맞습니다' 오프너 금지를 공통 규칙에 명확히 하고, 프로젝트 기술 지침에 LangChain·LangGraph 공식 문서 준수를 추가했습니다. 0.13.24는 공통 응답 규칙에 무조건 동의·무조건 반대 금지를 추가했고, 0.13.23은 Anthropic 지침 참조를 예시 목록과 안정적인 문서 입구로 정리했습니다. 0.13.22는 루프 표현을 에이전트 루프·하네스 설계로 명확히 했습니다. 0.13.21은 참조 규칙을 추가했고, 0.13.20은 OpenCode와 Antigravity CLI의 자동 라우팅 설치 경로를 보강했습니다. 0.13.18 웹 패키지는 GitHub 원본을 새로 복제해 재생성할 수 있음을 확인했고, ChatGPT·Claude·Gemini 웹에는 사용자가 0.13.18을 재업로드했습니다. 0.13.20 웹 패키지 재업로드와 교체 후 호출은 미확인입니다. 이전 버전의 등록 기록은 각 웹 가이드에 있습니다. [검증 이력](docs/test-history.md)

## 플러그인 기능과 호출 방법

예를 들어 기존 소스를 함께 읽는 `learn-source` 스킬은 다음과 같이 호출합니다.

| 도구 | 입력 예시 |
| --- | --- |
| Claude Code | `마이 소스 학습 ./src` 또는 `/my:learn-source ./src` |
| Codex | `$` 목록에서 `my:learn-source`를 선택하고 `./src를 함께 읽어 줘`를 덧붙입니다. 키워드 훅이 동작하면 `마이 소스 학습 ./src`도 사용할 수 있습니다. |
| Antigravity CLI | `agy` 세션에서 `마이 소스 학습 ./src`를 입력합니다. `/hooks`에서 `my-keyword`를 확인할 수 있습니다. |
| OpenCode | 설치 도구를 쓰면 데스크탑과 CLI에서 `마이 소스 학습 ./src`로 자동 라우팅됩니다. 어댑터가 없으면 `@learn-source 현재 프로젝트의 ./src를 함께 읽어 줘`라고 입력합니다. |

아래 표의 스킬 이름을 바꿔 같은 방식으로 호출할 수 있습니다. `{…}`에는 실제 값을 넣습니다. `[…]`로 표시한 학습 자료나 경로는 호출할 때 함께 적거나 스킬이 물을 때 알려 줍니다.

### 작업과 학습

프로젝트에서는 분석·설계·구현·검증·배포의 산출물과 승인 기준을 확인합니다. 공부에서는 자료의 이해와 기술 적용을 돕고, 기존 소스 학습의 진도 저장은 요청할 때만 합니다.

`마이 작업 종료`는 다음 할 일과 당시 Git `HEAD`를 인계 문서에 기록합니다. 같은 프로젝트의 새 세션에서 `마이 작업 시작`을 실행하면 최신 인계를 읽고, 인계에 기록된 브랜치와 커밋을 현재 Git 이력과 대조한 뒤 이어갈 첫 작업을 제안합니다. 다른 기기에서 재개할 때는 필요한 브랜치와 커밋을 먼저 동기화하고 인계 문서를 가져옵니다.

학습은 자료를 근거로 진행하며, 핵심 용어는 처음 나올 때 쉽게 풀고 자료에서 어떤 뜻으로 쓰이는지 설명합니다. 결과는 대화에서 전달하며, 요청하면 짧은 Markdown 요약을 제공합니다.

모든 명령은 `마이` 없이 밑줄 별칭으로도 호출할 수 있습니다. `작업_시작`처럼 인자가 없는 별칭은 메시지 전체가 일치해야 합니다. `프로젝트_구현 todo`처럼 인자가 필요한 별칭은 뒤에 값을 적습니다. 값이 빠지면 사용법을 보여 줍니다. `소스학습`처럼 붙여 쓰는 기존 학습 별칭도 사용할 수 있습니다.

| 스킬 | 키워드 입력 | 기능 내용 |
| --- | --- | --- |
| `work-start` | `마이 작업 시작` · `작업_시작` | 프로젝트와 Git 상태를 브리핑하고, 최신 인계를 현재 상태와 대조해 이어갈 첫 작업을 제안합니다. |
| `work-end` | `마이 작업 종료` · `작업_종료` | 변경 사항과 검증 결과를 정리하고, 커밋 메시지 초안과 다음 할 일이 담긴 인계 문서를 만듭니다. |
| `work-status` | `마이 작업 현황` · `작업_현황` | 명세와 최근 인계 문서를 바탕으로 프로젝트의 할 일, 진행 중, 완료 항목을 보여 줍니다. |
| `learn-class` | `마이 수업 학습 [자료]` · `수업_학습 {자료}` · `수업학습 {자료}` | 강의 자료와 실습 코드의 핵심을 설명하고, 질의응답과 이해도 점검으로 핵심 개념을 이해하도록 돕습니다. |
| `learn-paper` | `마이 논문 학습 [PDF 또는 arXiv 링크]` · `논문_학습 {논문}` · `논문학습 {논문}` | 논문의 문제, 방법, 실험 결과와 한계를 정리하고 질의응답으로 핵심 기여와 한계를 짚습니다. |
| `learn-source` | `마이 소스 학습 [경로]` · `소스_학습 {경로}` · `소스학습 {경로}` | 로컬 코드의 진입점과 주요 실행 흐름을 파일과 줄 번호를 근거로 설명합니다. |
| `learn-github` | `마이 깃허브 학습 [URL]` · `깃허브_학습 {URL}` · `깃허브학습 {URL}` | GitHub 저장소의 README와 소스를 읽고 주요 모듈과 실행 흐름을 커밋 기준으로 설명합니다. |
| `learn-adversarial` | `마이 적대적 학습 {대상}` · `적대적_학습 {대상}` · `적대학습 {대상}` | 주장이나 답변의 전제를 원본 자료와 대조하고, 빠진 가정과 반례를 중요도와 함께 알려 줍니다. |

### 프로젝트와 도구 설정

| 스킬 | 키워드 입력 | 기능 내용 |
| --- | --- | --- |
| `project-create` | `마이 프로젝트 {name} 생성` · `프로젝트_생성 {name}` | 승인 후 공식 생성기로 프로젝트 뼈대를 만들고, 공통 Markdown 문서와 스택별 검증 가이드를 추가합니다. |
| `project-define` | `마이 프로젝트 {name} 정의` · `프로젝트_정의 {name}` | 요구사항에 ID를 붙이고 기능 명세와 DB·API·화면 계약 초안을 작성해 승인을 요청합니다. |
| `project-build` | `마이 프로젝트 {name} 구현` · `프로젝트_구현 {name}` | 승인된 명세를 기준으로 기능을 DB, API, 화면, 테스트까지 하나씩 구현합니다. |
| `project-verify` | `마이 프로젝트 {name} 검증` · `프로젝트_검증 {name}` | 타입 검사, 계약 테스트, E2E를 실행하고 요구사항별 검증 결과를 명세에 기록합니다. |
| `project-deploy` | `마이 프로젝트 {name} 배포` · `프로젝트_배포 {name}` | 빌드, 환경 변수, 마이그레이션과 되돌리기 방법을 확인하고, 배포 명령을 검토받은 뒤 실행합니다. |
| `sync` | `마이 설정 동기화 {원본}->{대상}` · `설정_동기화 {원본}->{대상}` | 도구 간 프로젝트 규칙과 스킬의 동기화 diff를 보여 주고, 승인 후 대상 설정에 반영합니다. |

예를 들어 `마이 프로젝트 todo 정의`로 기능을 정의하고, 명세 승인 뒤 `마이 프로젝트 todo 구현`을 호출합니다. 설정 동기화는 `마이 설정 동기화 claude->codex`처럼 입력합니다. 방향에는 `claude`, `codex`, `gemini` 중 두 도구를 사용합니다.

### 플러그인 관리

| 스킬 | 키워드 입력 | 기능 내용 |
| --- | --- | --- |
| `plugin-status` | `마이 플러그인 현황` · `플러그인_현황` | 설치 버전, 전체 키워드, 최근 변경 이력, 설정 요약과 개선 대기 건수를 보여 줍니다. |
| `plugin-issue` | `마이 플러그인 문제 {내용}` · `플러그인_문제 {내용}` | 사용 중 겪은 문제나 개선 아이디어를 한 건 기록하고, 나중에 찾을 수 있도록 개선 ID를 알려 줍니다. |
| `plugin-apply` | `마이 플러그인 개선` · `플러그인_개선` | 기록된 개선 항목의 수정안을 보여 주고, 승인 후 원본에 적용해 테스트하고 버전을 올립니다. |
| `plugin-config` | `마이 플러그인 설정` · `플러그인_설정` | 플러그인 원본 경로와 Mermaid 검사 방식 등 현재 설정을 보여 주고, 승인 후 변경합니다. |

웹에서 `마이 플러그인 문제 {내용}`을 입력하면 이슈 제목과 본문 초안을 받습니다. GitHub에서 이슈를 작성하려면 로그인이 필요합니다. [GitHub 새 이슈](https://github.com/mykim711231/my/issues/new)

키워드 훅이 동작하는 세션에서 `마이 학습`이나 `마이 프로젝트`만 입력하면 해당 명령의 입력 양식을 볼 수 있습니다. [키워드 원본](plugins/my/scripts/keywords.json)

명령을 실행하지 않고 이름만 말하려면 맨 앞에 `\`를 붙입니다. 예: `\마이 작업 종료는 언제 쓰나요?` 따옴표나 백틱으로 감싸도(`"마이 작업 종료"는…`) 키워드로 보지 않습니다.

## 프로젝트 구현과 검증 흐름

`마이 프로젝트 {name} 구현`은 승인된 명세를 기준으로 기능을 작은 동작으로 나눠 진행합니다.

1. **테스트 먼저** — 기대 결과와 정상·경계·오류 사례를 정합니다. 기존 테스트로 현재 상태를 확인하고, 데이터가 없으면 수용 기준에 맞는 합성 데이터를 마련합니다.
2. **검증된 코드 재사용** — 단위 테스트와 서비스가 같은 업무 함수나 메서드를 호출합니다. 함께 바뀌어야 할 규칙은 공용 코드로 두고, 반복되는 서비스 뼈대는 검증된 템플릿에서 가져와 계약·권한 등 달라지는 부분을 수정합니다.
3. **작은 동작마다 확인** — 구현할 때마다 관련 테스트를 다시 실행합니다. 연계 상대가 구축되거나 대상 테스트 환경이 준비되면 기존 단위 테스트를 다시 실행하고, 실제 계약·통합 테스트도 수행합니다.
4. **증거로 완료 판정** — 합성 데이터 검증 결과와 대상 환경 재검증 결과를 따로 기록합니다. `마이 프로젝트 {name} 검증`에서 필수 증거가 빠지면 완료를 보류합니다.

[구현 스킬](plugins/my/skills/project-build/SKILL.md) · [검증 스킬](plugins/my/skills/project-verify/SKILL.md)

## 개발 환경과 명령

기존 프로젝트에서 `docs/stack.md`가 빠졌으면 `마이 작업 시작`으로 초안을 마련합니다. 로컬에서는 승인 후 새 문서를 저장하고, 웹에서는 프로젝트 자료를 첨부하면 Markdown 초안을 받을 수 있습니다.

프로젝트를 만들거나 설정을 동기화할 때 실제 명령을 실행하는 OS·셸과 체크아웃을 확인합니다. Windows 네이티브와 WSL2, macOS, Linux, 클라우드 CI·컨테이너·원격 개발 환경을 구분합니다. 프로젝트의 `docs/stack.md`에 지원할 환경과 명령을 적고, 실행한 환경의 검증 결과를 기록합니다. 모델이나 실행 도구를 바꾼 뒤에는 훅, 파일·셸 도구, 채팅 모드와 대표 스킬의 결과를 다시 확인합니다. [모델 교체 후 동작 점검](docs/model-smoke-tests.md)

## 저장소 구조

```text
my/
├── .claude-plugin/marketplace.json      # 설치할 플러그인과 경로 등록
├── plugins/my/                         # 마켓플레이스 설치 대상
│   ├── .claude-plugin/plugin.json       # 플러그인 이름과 버전
│   ├── .antigravity-plugin/plugin.json  # Antigravity 설치 정보와 버전
│   ├── CHANGELOG.md                     # 버전별 변경 이력
│   ├── skills/<스킬>/                   # SKILL.md는 로컬 지침, chat.md는 웹 지침
│   ├── rules/                           # 공통·프로젝트·공부 규칙
│   ├── hooks/                           # 세션 시작·프롬프트 제출 훅 등록
│   ├── hooks.json                       # Antigravity 프롬프트 라우팅 훅
│   ├── opencode/                        # OpenCode V1/V2 키워드 라우팅 어댑터
│   ├── scripts/                         # 키워드 라우팅, 파일 처리, 검증
│   └── templates/                       # 인계·프로젝트 Markdown 양식
├── tools/                              # 웹 패키징·OpenCode 설치 도구와 공통 자료
├── tests/                              # 원본 저장소에서 실행하는 회귀 테스트
└── docs/
    ├── Plugin-사용법/                  # 도구별 설치·호출·업데이트 가이드
    ├── plan.md                          # 초기 설계 기록
    └── test-history.md                  # 버전별 검증 결과
```

### 개선할 때 먼저 볼 곳

| 바꾸려는 것 | 먼저 볼 곳 |
| --- | --- |
| 특정 스킬의 질문, 절차, 결과 | [스킬 폴더](plugins/my/skills)의 해당 `SKILL.md`. 웹에서도 적용할 변경이면 같은 폴더의 `chat.md`를 확인합니다. |
| 모든 my 스킬의 공통 규칙 | [rules/AGENTS.md](plugins/my/rules/AGENTS.md). 시작 훅과 스킬이 이 파일을 읽고 웹 패키지는 본문을 포함합니다. 플러그인의 목적별 지침은 [프로젝트](plugins/my/rules/project.md)와 [공부](plugins/my/rules/learning.md)에 있으며, 각 저장소의 고유 규칙은 그 프로젝트 루트의 `AGENTS.md`에 둡니다. |
| `마이 …` 호출 문구나 연결 대상 | [키워드 표](plugins/my/scripts/keywords.json)와 [라우팅 스크립트](plugins/my/scripts/keyword.mjs)를 확인합니다. 훅 등록은 [Claude·Codex](plugins/my/hooks/hooks.json)와 [Antigravity](plugins/my/hooks.json)에서 확인합니다. |
| 인계 문서·프로젝트 생성 | 출력 양식은 [templates](plugins/my/templates), 파일을 만들고 읽는 동작은 [scripts](plugins/my/scripts)의 `work.mjs`, `project.mjs`를 확인합니다. |
| OpenCode 자동 라우팅·설치 | [opencode 어댑터](plugins/my/opencode), [설치 도구](tools/install-opencode.mjs), [설정 헬퍼](plugins/my/scripts/opencode.mjs)를 확인합니다. |
| 웹 업로드 패키지 | [pack-web.mjs](tools/pack-web.mjs)와 [웹 공통 자료](tools/web)를 확인합니다. |
| 변경 후 기존 동작 검증 | [tests](tests)에서 관련 테스트를 찾고, 저장소 루트에서 `node --test "tests/*.test.mjs"`를 실행합니다. 검증 결과는 [검증 이력](docs/test-history.md)에 기록합니다. |
| 모델 업데이트·제공사 변경·로컬 LLM 검증 | [모델 교체 후 동작 점검](docs/model-smoke-tests.md)의 절차로 도구·채팅 모드 지원 범위를 확인하고, 대표 사례와 실패 대응 결과를 기록합니다. |

## 내 포크 개선하기

`plugin_src`를 내 포크의 로컬 체크아웃으로 지정합니다. `plugin-issue`로 개선점을 기록하고, `plugin-apply`에서 수정안과 diff를 검토한 뒤 반영합니다. 도구별 업데이트 절차로 변경을 확인하고, 원본에도 공유하고 싶다면 포크에서 PR을 열 수 있습니다. [포크 설정과 개선 절차](docs/Plugin-사용법/README.md#내-포크에서-개선하기)

[변경 이력](plugins/my/CHANGELOG.md) · [설계 문서](docs/plan.md)
