# my 사용 안내

데스크탑과 CLI 설치는 [루트 README](../../README.md#설치하고-시작하기)의 환경별 안내를 따른다. 웹에서 쓸 파일은 아래 절차로 만들고, 직접 수정할 원본은 [포크 설치](#포크-설치) 절차로 준비한다.

## 짧은 별칭

모든 `마이 …` 명령에는 `마이` 없이 쓸 수 있는 밑줄 별칭이 있다. 인자가 없는 별칭은 앞뒤 공백을 제외한 메시지 전체가 일치할 때 호출된다. 인자가 필요한 별칭은 첫 단어에 쓰고, 뒤에 공백을 두고 값을 넣는다. 값이 빠지면 사용법을 보여 준다.

| 입력 | 기능 |
| --- | --- |
| `작업_시작` | 프로젝트 상태와 최근 인계를 확인한다. |
| `작업_현황` | 프로젝트의 할 일, 진행 중, 완료 항목을 보여 준다. |
| `플러그인_현황` | my 플러그인의 버전과 명령을 보여 준다. |
| `논문_학습 논문.pdf` | 논문의 흐름과 핵심 기여를 학습한다. |
| `프로젝트_구현 todo` | 승인된 명세를 기준으로 todo 프로젝트를 구현한다. |
| `설정_동기화 claude->codex` | 동기화 대상과 변경안을 확인한다. |

### 학습

학습에는 밑줄을 넣은 별칭과 붙여 쓰는 별칭을 모두 사용할 수 있다.

| 기능 | 입력 예시 |
| --- | --- |
| 수업 학습 | `수업_학습 강의자료.pdf` 또는 `수업학습 강의자료.pdf` |
| 논문 학습 | `논문_학습 논문.pdf` 또는 `논문학습 논문.pdf` |
| 기존 소스 학습 | `기존_소스_학습 ./src` 또는 `소스학습 ./src` |
| GitHub 학습 | `깃허브_학습 https://github.com/owner/repo` 또는 `깃허브학습 https://github.com/owner/repo` |
| 적대적 학습 | `적대적_학습 이 설계안` 또는 `적대학습 이 설계안` |

로컬에서는 최신 플러그인의 키워드 라우터를 사용한다. 웹에서는 최신 패키지를 올리면 모델이 별칭을 보고 스킬을 선택한다. [스킬별 기능과 기본 명령](../../README.md#작업과-학습)

## 웹 패키지 만들기

패키지를 만들 PC에 Git과 Node.js가 필요하다. ZIP 생성에 쓰는 `zlib.crc32`는 Node.js 22.2부터 제공되며, 20.x에서는 20.15부터 쓸 수 있다. [Node.js API 문서](https://nodejs.org/api/zlib.html#zlibcrc32data-value)

처음 설치할 때는 저장소를 복제하고 복제한 `my` 폴더로 이동한다. 이미 복제했다면 해당 저장소 루트로 이동한다.

```powershell
git clone https://github.com/mykim711231/my
Set-Location my
```

저장소 루트에서 패키지를 만든다.

```powershell
node tools/pack-web.mjs
```

| `dist/web/`의 파일 또는 폴더 | 사용할 화면 |
| --- | --- |
| `my-chatgpt-plugin.zip` | [ChatGPT 웹](web-chatgpt.md#설치)의 **새 플러그인** |
| `my-claude-plugin.zip` | [Claude 웹](web-claude.md#설치)의 **플러그인 업로드** |
| `my-skill.zip` | [Claude 웹](web-claude.md#설치)의 **스킬 업로드** |
| `my/` | [Gemini 웹](web-gemini.md#설치)의 **스킬 → 만들기 → 업로드** |
| `my-onefile.md` | 프로젝트·GPT·Gem 지침 또는 대화 첨부 |

## 웹 패키지 업데이트

저장소 루트에서 `git pull --ff-only`로 체크아웃을 갱신한다. 성공하면 `node tools/pack-web.mjs`를 다시 실행하고, 사용 중인 웹 서비스에서 `dist/web/`의 새 결과물로 교체한다. [ChatGPT 업데이트](web-chatgpt.md#업데이트) · [Claude 업데이트](web-claude.md#업데이트) · [Gemini 업데이트](web-gemini.md#업데이트)

웹의 현황표와 최근 변경은 올린 패키지에 들어 있다. GitHub에 푸시하거나 로컬 설치본을 갱신한 뒤에는 사용하는 서비스에서 업로드 파일을 따로 교체한다. 0.13.18 패키지 생성은 확인했고, 사용자가 ChatGPT·Claude·Gemini 웹에 재업로드했다. 교체 후 새 세션 실행은 미확인이다. 교체한 뒤 새 대화에서 `마이 플러그인 현황`을 보내 버전과 최근 변경을 확인한다. 같은 버전으로 패키지를 다시 만들었을 때는 최근 변경 내용을 비교해 교체 여부를 확인한다. 대화 첨부로 쓰는 경우 새 대화에 최신 `my-onefile.md`를 첨부한다.

## 포크 설치

GitHub 계정, Git, Node.js가 필요하다. `YOUR_GITHUB_ID`는 내 GitHub 계정명으로 바꾼다.

1. GitHub에서 [원본 저장소](https://github.com/mykim711231/my)를 열고 **Fork**를 눌러 내 계정에 복사한다.
2. PowerShell에서 내 포크를 복제한다. `$MyRepo`는 로컬 체크아웃 경로다. 다른 위치를 쓰려면 첫 줄을 바꾼다.

   ```powershell
   $MyRepo = Join-Path $env:USERPROFILE 'src/my'
   git clone https://github.com/YOUR_GITHUB_ID/my.git $MyRepo
   git -C $MyRepo remote get-url origin
   ```

3. `origin`이 내 포크를 가리키는지 확인한 뒤, 쓰는 도구에서 포크를 가리키게 한다.

| 도구 | 바꿀 곳 |
| --- | --- |
| [Claude Code CLI](claude-code.md#설치) · [Claude 데스크탑](claude-desktop.md#설치) | 마켓플레이스 등록의 `mykim711231/my`를 `$MyRepo`(로컬) 또는 `YOUR_GITHUB_ID/my`(푸시한 포크)로 |
| [Codex CLI](codex.md#설치) · [ChatGPT 데스크탑](chatgpt-desktop.md#설치) | 위와 같음 |
| [OpenCode](opencode-desktop.md#설치) | `node $MyRepo/tools/install-opencode.mjs`로 `skills.paths`와 어댑터를 등록 |
| [Antigravity CLI](antigravity-cli.md#설치) | `agy plugin install (Join-Path $MyRepo 'plugins/my')`로 포크의 플러그인 설치 |
| 웹 채팅 ([ChatGPT](web-chatgpt.md#설치) · [Gemini](web-gemini.md#설치) · [claude.ai](web-claude.md#설치)) | `$MyRepo`에서 `pack-web.mjs`를 실행하고 사용 환경에 맞는 생성물을 올림 |

기존 `my` 등록과 출처가 다르면 전환할 때 기존 마켓플레이스 등록을 먼저 제거한다.

## 내 포크에서 개선하기

1. `plugin-config` 스킬에서 원본 경로(`plugin_src`)를 내 체크아웃의 절대 경로로 저장한다. PowerShell에서 임시로 지정하려면 도구를 실행하기 전에 `$env:MY_PLUGIN_SRC = $MyRepo`를 입력한다. 이 환경 변수가 저장된 설정보다 우선한다.
2. `plugin-issue` 스킬로 불편한 점이나 개선 아이디어를 기록한다. 같은 도구에서 `plugin-apply` 스킬을 열고 대기 목록의 고칠 원본이 내 체크아웃의 `plugins/my`인지 확인한다.
3. 반영할 항목을 고르고 수정안과 diff를 검토해 승인한다. 스킬은 내 체크아웃에 적용하고, 검증을 통과하면 버전을 올린 뒤 커밋 여부를 묻는다. 구조 검증에는 Claude Code의 `plugin-dev` 또는 `claude plugin validate`가 필요하므로, 다른 도구에서 개선할 때도 Claude Code를 준비한다.
4. 각 안내서의 업데이트 절차로 변경을 반영한다. GitHub에서 내 포크를 설치했다면 검증한 커밋을 포크에 푸시하고 마켓플레이스를 갱신한다. 원본에도 공유하려면 포크에서 PR을 연다.

## 테스트 실행

`my` 플러그인 자체를 검증하려면 포크의 저장소 루트에서 실행한다.

```powershell
node --test "tests/*.test.mjs"
```

`my`로 생성한 프로젝트를 검증하려면 생성된 프로젝트 루트에서 해당 프로젝트의 `docs/stack.md`에 안내된 검증 명령을 실행한다.

## 원본 저장소와 설치본의 파일

- `tests/`는 원본 저장소의 루트에 있다. `마이 플러그인 개선`은 원본에서 테스트를 실행하며, 마켓플레이스는 `plugins/my/`를 설치한다. [검증 이력](../test-history.md)
- 웹 업로드 파일은 원본 저장소에서 `node tools/pack-web.mjs`로 만든다.
- `templates/`에는 `마이 작업 종료`, 프로젝트 생성에 쓰는 양식이 들어 있다. 이 양식은 해당 기능을 제공하는 설치본에 포함한다.

`plugin-apply`는 로컬 도구에서 실행한다.

---

[다른 환경](../../README.md#설치하고-시작하기) · [변경 이력](../../plugins/my/CHANGELOG.md)
