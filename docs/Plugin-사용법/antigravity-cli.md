# Antigravity CLI에서 my 사용하기

Antigravity CLI(`agy`)에 my를 설치하면 공통 스킬과 `PreInvocation` 훅이 함께 등록된다. 새 세션에서 `마이 …`를 입력하면 훅이 해당 스킬을 연결한다. [Antigravity 플러그인 명세](https://antigravity.google/docs/build-plugins/)

## 설치

Antigravity CLI, Git, Node.js가 필요하다. PowerShell에서 `agy --version`, `git --version`, `node --version`으로 확인한다. 이미 복제한 저장소가 있으면 `$MyRepo`를 그 경로로 바꾸고 `git clone`을 건너뛴다.

```powershell
$MyRepo = Join-Path $env:USERPROFILE 'src/my'
git clone https://github.com/mykim711231/my.git $MyRepo
$MyPlugin = Join-Path $MyRepo 'plugins/my'
agy plugin validate "$MyPlugin"
agy plugin install "$MyPlugin"
agy plugin list
```

검증 중 `hooks/hooks.json`에 관한 경고가 표시될 수 있다. Antigravity용 훅은 `plugins/my/hooks.json`에서 읽는다. [공식 멀티 도구 저장소 안내](https://antigravity.google/docs/build-plugins/#warnings-in-multi-tool-repositories)

## 호출

`my-keyword` 훅이 활성화된 세션에서 `작업_시작`, `소스_학습 ./src`, `플러그인_현황`, `프로젝트_정의 todo`로도 호출할 수 있다. [별칭 입력 규칙과 전체 명령표](README.md#짧은-별칭)

작업할 프로젝트 폴더에서 `agy`로 새 세션을 시작하고 `/hooks`에서 `my-keyword`가 활성화됐는지 확인한다. 상대 경로는 작업 프로젝트를 기준으로 입력한다.

| 하려는 일 | 대화창에 입력 |
| --- | --- |
| 설치 상태와 키워드 보기 | `마이 플러그인 현황` |
| 인계를 읽고 작업 시작 | `마이 작업 시작` |
| 기존 코드 흐름 학습 | `마이 소스 학습 ./src` |
| 요구사항과 명세 작성 | `마이 프로젝트 todo 정의` |

자동 연결을 확인하기 어렵다면 `/plugin`에서 `my`가 활성화됐는지 확인한다. 대화창에서 `my의 work-start 스킬을 사용해 현재 프로젝트 작업을 시작해 줘.`처럼 스킬 이름을 직접 지정할 수도 있다. [Antigravity 훅 안내](https://antigravity.google/docs/hooks/)

## 업데이트

같은 원본을 갱신하고 플러그인을 다시 설치한 뒤 새 세션을 연다. 내 포크를 쓰는 경우 `$MyRepo`는 포크의 체크아웃을 가리킨다.

```powershell
git -C $MyRepo pull --ff-only
agy plugin install (Join-Path $MyRepo 'plugins/my')
agy plugin list
```
