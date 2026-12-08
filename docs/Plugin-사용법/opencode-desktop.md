# OpenCode에서 my 사용하기

OpenCode 데스크탑과 CLI에서 복제한 `my`의 스킬과 키워드 라우팅 어댑터를 등록한다. 어댑터는 OpenCode V1의 `chat.message`와 V2의 `session.hook("prompt")`를 지원한다. [OpenCode 스킬](https://opencode.ai/docs/skills/) · [OpenCode 플러그인](https://opencode.ai/docs/plugins/)

- 필요한 것: OpenCode 데스크탑 또는 CLI, Git, Node.js. 스킬이 현황 출력과 인계 문서 작성에 Node.js 스크립트를 쓴다.
- `마이` 키워드: 설치 도구를 쓰면 자동(어댑터). 어댑터를 쓰지 않으면 `@<스킬>`로 부른다.

## 설치

1. 저장소를 복제한다.

   ```powershell
   git clone https://github.com/mykim711231/my.git
   cd my
   ```

2. 설치 도구로 전역 설정에 등록한다. Windows·macOS·Linux에서 같은 명령을 쓴다.

   ```powershell
   node tools/install-opencode.mjs
   ```

   - 프로젝트에만 설치: `node tools/install-opencode.mjs --project`
   - 변경 미리보기: `--dry-run`, 등록 확인: `--check`, 제거: `--uninstall`
   - 설정 파일 직접 지정: `--config <경로>`, 체크아웃 직접 지정: `--root <경로>`
   - 도구는 `~/.config/opencode/opencode.json`(또는 `.jsonc`)의 `skills.paths`와 `plugin`(V1) 또는 `plugins`(V2)에 이 체크아웃의 경로를 넣는다. 기존 파일은 백업한다.
   - `plugins` 배열이 있으면 V2로 판단한다. 강제하려면 `--mode v1|v2`.

3. OpenCode를 완전히 종료하고 다시 연다. 설정은 시작 시 한 번 로드된다.

### 수동 등록

설정 파일을 직접 고치려면 다음 경로를 넣는다. `YOUR_CHECKOUT`은 복제한 `my` 폴더의 절대 경로다.

- V1: `skills.paths`에 `<YOUR_CHECKOUT>/plugins/my/skills`, `plugin` 배열에 `<YOUR_CHECKOUT>/plugins/my/opencode/index.js`의 `file://` URL.
- V2: `skills` 배열에 `<YOUR_CHECKOUT>/plugins/my/skills`, `plugins` 배열에 `<YOUR_CHECKOUT>/plugins/my/opencode/v2` 디렉터리 경로.

```json
{
  "$schema": "https://opencode.ai/config.json",
  "skills": {
    "paths": ["C:/Users/YOUR_USER/src/my/plugins/my/skills"]
  },
  "plugin": ["file:///C:/Users/YOUR_USER/src/my/plugins/my/opencode/index.js"]
}
```

스크립트와 템플릿을 찾을 수 있도록 체크아웃의 폴더 구조를 유지한다. [OpenCode 설정](https://opencode.ai/docs/config/) · [설정 스키마](https://opencode.ai/config.json)

## 설치 확인

- 데스크탑: 앱을 다시 열고 새 대화에서 `마이 작업 시작`을 입력한다. `work-start` 스킬이 실행되면 자동 라우팅이 동작한다. `@plugin-status`로 버전과 명령 목록을 확인할 수 있다.
- CLI: `opencode --version`으로 CLI를 확인한다(없으면 [OpenCode 설치 안내](https://opencode.ai/docs/)). 전역 설치면 아무 프로젝트 루트에서나, 프로젝트 설치면 해당 프로젝트 루트에서 `opencode`를 실행한다. [OpenCode CLI](https://opencode.ai/docs/cli/)

이미 수동 로컬 라우터를 쓰는 PC에서는 설치 도구가 기존 라우터와 참조 복제본을 표시하고 어댑터를 중복 등록하지 않는다. `--check`는 설정과 파일의 존재 여부를 확인한다. 실제 발동은 데스크탑과 CLI의 새 세션에서 각각 확인한다.

자동 라우팅이 안 되면 `node tools/install-opencode.mjs --check`로 등록 상태를 확인하고, 설정을 저장한 뒤 OpenCode를 완전히 다시 연다. `@` 호출을 지원하지 않는 버전이면 `skill 도구로 plugin-status를 불러오고 그 지시에 따라 my 플러그인 현황을 보여 줘`라고 입력한다.

## 작업별 호출

라우터를 연결한 데스크탑과 CLI에서 `작업_시작`, `소스_학습 ./src`, `플러그인_현황`을 입력할 수 있다. [별칭 입력 규칙과 전체 명령표](README.md#짧은-별칭)

설치 도구를 쓰면 첫 열의 `마이 …` 입력이 자동으로 라우팅된다. 어댑터가 없거나 `@` 호출을 쓰려면 둘째 열을 사용한다.

| 하려는 일 | `마이` 입력 | `@` 입력 |
| --- | --- | --- |
| 프로젝트 브리핑과 최근 인계 재개 | `마이 작업 시작` | `@work-start 현재 프로젝트를 브리핑해 줘` |
| 작업 요약과 인계 문서 작성 | `마이 작업 종료` | `@work-end 이번 작업을 요약하고 인계 문서를 작성해 줘` |
| 기존 소스 함께 읽기 | `마이 소스 학습 ./src` | `@learn-source 현재 프로젝트의 ./src를 함께 읽어 줘` |
| 플러그인 문제 기록하기 | `마이 플러그인 문제 현황 출력에 버전이 빠진 문제를 기록해 줘` | `@plugin-issue 현황 출력에 버전이 빠진 문제를 기록해 줘` |

- 다른 기능도 `마이 …` 또는 스킬 이름 앞에 `@`를 붙여 부른다.
- 외부 폴더 접근 요청이 나오면 복제한 `my` 체크아웃 경로인지 확인한다. [OpenCode 권한](https://opencode.ai/docs/permissions/)

전체 키워드와 스킬 이름: [루트 README](../../README.md#플러그인-기능과-호출-방법) · [키워드 원본](../../plugins/my/scripts/keywords.json)

## 업데이트

```powershell
git pull
node tools/install-opencode.mjs
```

체크아웃을 원하는 버전으로 갱신하고 설치 도구를 다시 실행한 뒤 OpenCode를 다시 연다. 경로가 같으면 중복 등록하지 않는다. `@plugin-status` 또는 `마이 플러그인 현황`으로 버전을 확인한다.

기존 로컬 라우터를 쓰는 경우 `node tools/install-opencode.mjs --check`에 표시된 참조 복제본도 갱신한다. OpenCode를 다시 연 뒤 `플러그인_현황`을 보내 밑줄 별칭을 확인한다.

---

[다른 환경](../../README.md#설치하고-시작하기) · [포크해서 개선하기](README.md)
