### FastAPI (`{{root}}`)

- 생성 도구: `uv init --app --no-readme`로 Python 프로젝트를 만든 뒤 `uv add fastapi uvicorn`을 실행한다.
- 생성 직후에는 `uv run python main.py`로 Python 환경을 확인한다. FastAPI 앱 모듈과 첫 엔드포인트는 기능 명세에 맞춰 구현한다. 그때 모듈 경로에 맞는 Uvicorn 실행 명령을 아래 표에 추가한다.
- Ruff, Pyright, pytest는 필요한 항목을 골라 `uv add --dev`로 설치한다. 검사 설정과 검증할 테스트가 생기면 `uv run ruff check .`, `uv run pyright`, `uv run pytest` 중 실제 적용한 명령을 표에 추가한다.
- OpenAPI 파일이 필요하면 앱 모듈에서 `app.openapi()`로 생성해 `{{contracts}}/openapi.json`에 저장한다. 내보내기 스크립트를 만들 경우 프로젝트 루트에서 모듈로 실행해 앱을 import할 수 있는지 확인한 뒤 계약 테스트를 실행한다.

| 명령 | 실행 위치 | 명령어 |
|---|---|---|
| 설치 | `{{root}}` | `uv sync` |
| 초기 실행 확인 | `{{root}}` | `uv run python main.py` |
