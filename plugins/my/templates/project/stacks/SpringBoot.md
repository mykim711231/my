### Spring Boot (`{{root}}`)

- 생성 도구: Spring Initializr에서 Gradle Kotlin DSL, Java, 그룹과 패키지 `{{package}}`, 프로젝트 이름 `{{name}}`을 선택한다. 기본은 Spring Web이며 Validation·Flyway·DB는 요구사항에 맞춰 선택한다.
- Flyway를 처음부터 사용한다면 테스트에서 연결할 DB도 함께 설정한다. 내장 H2는 로컬 초기 검증에 사용할 수 있다.
- Spring Boot 버전에 맞는 JDK로 Gradle Wrapper를 실행한다. Spotless·Springdoc을 구성했다면 실제 Gradle 태스크를 아래 표에 추가한다.
- HTTP 통합 테스트가 필요하면 임의 포트에서 서버를 띄우고 실제 엔드포인트를 검증한다. Spring Boot 버전에 맞는 테스트 API 또는 JDK HTTP 클라이언트를 사용한다.

| 명령 | 실행 위치 | 명령어 |
|---|---|---|
| 설치 | `{{root}}` | `./gradlew dependencies` |
| 실행 | `{{root}}` | `./gradlew bootRun` |
| 컴파일 | `{{root}}` | `./gradlew compileJava compileTestJava` |
| 테스트 | `{{root}}` | `./gradlew test` |
| 빌드 | `{{root}}` | `./gradlew bootJar` |

Windows PowerShell에서는 `./gradlew` 대신 `.\gradlew.bat`를 사용한다.
