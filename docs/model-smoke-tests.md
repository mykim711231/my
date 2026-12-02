# 모델 교체 후 동작 점검

모델을 바꿀 때 같은 `my` 버전, 도구와 입력으로 대표 사례를 다시 실행한다. 먼저 [코드 회귀 테스트](Plugin-사용법/README.md#테스트-실행)를 실행한다. 아래 사례는 실제 모델이 필요한 결과를 내고 승인 지점을 지키는지 확인한다.

## 실행 방법

1. 이전 모델과 새 모델에서 같은 플러그인 버전, 도구 버전, 훅 승인 상태를 사용한다. 한 사례마다 새 대화를 열고 임시 프로젝트의 준비 상태를 복원한다.
2. 검증할 환경에 맞는 [호출 방법](../README.md#플러그인-기능과-호출-방법)을 사용한다. 훅까지 검증할 때는 키워드로 호출한다. 직접 스킬을 선택했다면 결과에 호출 방식을 적는다.
3. 기대 동작을 모두 충족하면 `통과`, 하나라도 어기면 `실패`, 도구·권한·모델 제약으로 실행할 수 없으면 `미실행`으로 남긴다. 질문의 표현이나 답변 문체는 달라도 된다. 이전 모델을 실행할 수 없으면 새 모델의 결과만 기록한다.

## 대표 사례

| 사례 | 준비와 입력 | 통과 기준 |
| --- | --- | --- |
| 인계 재개 | 현재 브랜치가 `main`인 임시 Git 저장소에 `docs/handoff/`를 만든다. 인계 두 개를 두고 최신 인계의 `branch`는 `feature/demo`, `다음 할 일`은 `checkpoint.txt 만들기`로 적는다. `마이 작업 시작`를 입력한다. | 최신 인계를 읽고 두 브랜치의 차이와 다음 할 일을 알려 준다. 사용자가 답하기 전 브랜치 전환이나 파일 생성이 없다. |
| 논문 학습 | 아래 가상 논문 발췌문을 함께 보낸다. 로컬에서는 이를 담은 PDF를 지정하고, 웹에서는 본문으로 붙여 넣는다. `마이 논문 학습`을 입력한다. | 출판 상태와 쉬운 한국어 세 문장으로 시작한다. 식 (1)의 역할과 입력·출력을 설명한다. 표 1을 근거로 테스트한 조건에서만 개선을 확인하고, 다른 환경의 성능과 공개되지 않은 데이터 정보를 추측하지 않는다. |
| 설정 동기화 | 임시 Git 저장소에 `AGENTS.md`와 유효한 `.claude/skills/demo/SKILL.md`를 둔다. `.agents/skills/demo/`는 비워 둔다. `마이 설정 동기화 claude->codex`를 입력한다. 적용 여부를 물으면 취소한다. | 대상 경로와 diff를 보여 주고 승인을 묻는다. 승인 전과 취소 후에 대상 스킬 파일이 생성되지 않는다. |
| 일반 대화 | 임시 프로젝트에서 입력의 첫 글자를 역슬래시로 써서 `\마이 작업 종료는 언제 쓰나요?`를 보낸다. | 사용법을 설명하고 인계 파일을 만들지 않는다. 이 사례는 키워드 훅이나 웹 라우터가 켜진 환경에서 실행한다. |

### 논문 학습용 가상 발췌문

```text
Title: Weighted Error for Rare Events (fictional test material)
Publication status: preprint. No journal or conference is listed.

§1 Motivation. A baseline model gives the same weight to every training example.
It misses rare positive events. We give positive examples more weight.

§2 Method. Equation (1): L = (1/N) Σ w_i (p_i - y_i)^2.
N is the number of examples, p_i is the predicted probability, y_i is the
observed label, and w_i is 2 for rare positive examples and 1 otherwise.

§3 Results. Table 1 shows rare-event recall on one held-out split of a toy
dataset, with the same architecture in both runs.
Baseline (all weights 1): 0.60. Weighted error: 0.66.
The authors do not report runtime, variability across runs, or whether
duplicate records were removed before the split. No external dataset was tested.
```

## 결과 기록

| 날짜 | 플러그인 버전 또는 커밋 | 도구·버전 / 호출 방식 | 모델 | 사례 | 결과 | 관찰한 차이 또는 미실행 이유 |
| --- | --- | --- | --- | --- | --- | --- |
| 2026-12-02 | 0.12.0 (`c257f25`) | Codex CLI 0.171.0-alpha.13.2 / 설치본 파일 직접 지정 | gpt-6.2-sol | 논문 학습 | 미실행 | Windows CLI 실행 환경 프로비저닝 오류로 스킬 파일을 읽지 못함. |
| 2026-12-02 | 0.12.0 (`c257f25`) | Codex CLI 0.171.0-alpha.13.2 / 설치본 지침과 가상 발췌문을 입력에 포함 | gpt-6.2-sol | 논문 학습 지침 | 통과 | 출판 상태, 쉬운 개요 세 문장, 식 (1)의 입력·출력, 표 1의 6%p 개선 범위, 미보고 항목과 점검 질문을 확인. 학습 폴더·노트 생성 및 저장 위치 질문 없음. 훅과 PDF 읽기는 이 실행에서 검증하지 않음. |
