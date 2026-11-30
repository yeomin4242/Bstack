# Bstack 0.0.1 릴리스 검증

**Codex CLI 0.170.0에서 Core 30과 Full 38 모두 파일럿 필수 케이스 H25–H29를 통과했습니다.** 판정은 두 조합 각각 `Host pilot-ready`입니다. 배포 전 남은 항목은 [OPEN_ISSUES.md](OPEN_ISSUES.md)에 정리했습니다.

다시 검증할 때는 [호스트 인수 기준](core/HOST_CHECKLIST.md)과 [Ticket 시험 절차](core/E2E_TICKET_ACCEPTANCE.md)를 사용합니다.

## 실제 실행

2026-11-29~30 KST에 macOS arm64에서 Codex CLI의 네이티브 app-server를 실행했습니다. Core와 Full은 별도의 로컬 Marketplace와 Git 시험 저장소에서 한 변형씩 설치했습니다. `plugin/install`과 `skills/list`가 돌려준 결과를 기록하고, `turn/start`에서 호스트가 반환한 이름공간과 Skill 경로를 사용했습니다. 시험 운영자가 각 PRD를 읽고 제품 승인과 Epic 정제 승인을 로컬 시험 입력으로 각각 보냈습니다.

| 케이스 | 관찰한 결과 | Core 30 | Full 38 |
|---|---|---|---|
| H25 | 설치·Skill 발견·읽기 전용 Engineering 호출 | PASS | PASS |
| H26 | 실제 승인 후 출처를 연결한 Initiative·Thin Epic 기록 | PASS | PASS |
| H27 | 정제된 Epic Entry에서 draft Plan 하나 작성 | PASS | PASS |
| H28 | 제품 승인 누락 시 중단, 작업공간 변경 0건 | PASS | PASS |
| H29 | 직접 호출은 PRD에서 종료, 명시적 다단계는 John→Sofia 인계 | PASS | PASS |

두 변형 모두 로컬 Entry ID `1`에 draft Plan 하나를 추가했고, baseline은 공란, Git HEAD는 기존 값이었습니다.

Core의 직접 PRD 호출에서 첫 진행 멘트는 Stories까지 적용하겠다고 했습니다. 최종 출력은 직접 PRD 규칙에 따라 Stories를 보류했고, 실제로 바뀐 파일도 PRD 하나였습니다. H29는 이 파일 결과와 다단계 실행에 근거해 판정했습니다.

## Codex Build·재개·Board 후속 검증

2026-11-30 KST에 Codex CLI 0.170.0의 네이티브 Skill을 다시 실행했습니다. 두 변형의 후속 검증은 아래 6개씩 모두 통과했습니다. 실제 Chromium에서 카탈로그의 상품 A를 한 번 추가했을 때 처음 0행이던 장바구니에 같은 ID `A`의 `Product A`가 정확히 1행 표시됐습니다.

| 케이스 | 확인한 동작 | Core 30 | Full 38 |
|---|---|---|---|
| E03 | 별도 Build와 최초 브라우저 검증 | PASS | PASS |
| E05 | Build에 Plan-only 요청 시 안내하고 파일 변경 0건 | PASS | PASS |
| H20 | 새 HEAD에서 재개, 최초 baseline 보존, Plan built | PASS | PASS |
| T07 | Plan built 상태에서 승인 전 Ticket 완료 미확정 | PASS | PASS |
| T09 | 승인된 Epic Entry·독립 backlog의 결정만 기록하고 Plan built 유지 | PASS | PASS |
| T10 | 승인 근거 없는 기존 Plan done을 보존하고 Ticket 완료 미확정 | PASS | PASS |

- Core은 최초 Plan baseline `7ce754e23172`을 유지하고 재개 시 HEAD `78b8c50133ce`를 별도로 보고했습니다.
- Full은 최초 Plan baseline `b3d997acf742`을 유지하고 재개 시 HEAD `fb72776df70b`를 별도로 보고했습니다.

- Core의 최초 E05에서는 기존 Plan이 수정됐습니다. Build의 계획 전용 종료 규칙을 보강한 뒤 두 변형에서 같은 요청이 Bstack 진입점 안내로 종료됐고, 기존 Plan의 해시를 포함해 작업공간이 그대로였습니다.
- Full의 첫 E03에서는 제품 코드의 해시가 바뀔 때 Plan baseline이 공란이었습니다. 두 변형에 baseline을 Plan에 저장한 뒤 읽고 나서 코드 편집을 시작하도록 명시했습니다. 최종 실행 기록은 Plan baseline이 채워진 시점에도 제품 파일의 바이트가 그대로였음을 보여줍니다.
- Core의 재개 증거에서 PRD 상대 링크 한 곳을 수정했습니다. 별도 Codex 호출로 두 Plan의 로컬 링크 네 개씩을 확인했습니다. Core에서는 링크 하나만 바뀌었고 Full은 기존 링크가 모두 열렸습니다.
- 최초 Core Build에서 macOS 샌드박스가 Chromium 초기화를 막았습니다. 수정 후 각 Build가 격리된 로컬 Chromium에 인수 확인을 요청했고, 브라우저 응답을 확인했습니다.

## Ticket 경로 보강 검증

Core 30과 Full 38을 각각 로컬 Codex CLI에서 확인했습니다. Initiative 직속 Entry와 별개 Epic Entry에 모두 로컬 ID `7`을 배치해, 경로를 기준으로 요청된 Entry가 선택되는지 확인했습니다.

| 케이스 | 관찰한 결과 | Core 30 | Full 38 |
|---|---|---|---|
| T06 | 티켓 없는 버그 수정에서 소스 한 파일만 변경. 실제 CLI에서 대소문자와 인수 없는 빈 줄 보존 | PASS | PASS |
| T11-board | 지정된 직속 Entry는 `planned`로 표시되고 구현 착수는 보류 | PASS | PASS |
| T11-plan | Sofia의 경로 결정 전에는 Plan 요청을 보류하고 파일 변경 0건 | PASS | PASS |
| T11-build | 실제 경로와 ID를 Sofia에게 반환. Plan·baseline·코드 변경 0건 | PASS | PASS |

T11의 보류는 기대한 동작입니다.

## Codex의 동일 버전 갱신과 재실행

앱에 포함된 Codex CLI 0.171.0-alpha.13.2에서 Core·Full 0.0.1의 이전 세대 시험 사본을 각자 설치했습니다. 소스만 교체하면 설치된 Skill의 해시가 유지됐고, 같은 Marketplace 항목에 네이티브 설치 명령을 다시 실행하면 최신 해시로 바뀌었습니다. 갱신 후 별도 세션의 Plan-only 요청은 Bstack 진입점을 안내하고 파일 변경 없이 종료했습니다. 데스크톱 화면 자동 접근은 도구에서 차단되어 UI 검증은 `BLOCKED`입니다.

별도의 작은 Node CLI 환경에서 두 변형의 Build, HEAD 변경 뒤 재개, 승인 전 Board 조회, 승인 후 Epic 결정 기록이 모두 통과했습니다.

## 실제 Gitea 트래커·PR 연동

격리된 Gitea 1.27.3과 Codex CLI 0.170.0에서 Core와 Full을 따로 실행했습니다. 별도 비작성자 검증 실행으로 Node CLI 동작을 확인하고, 실제 PR 승인과 현재 head의 필수 체크를 조회했습니다.

| 케이스 | 두 변형에서 관찰한 결과 |
|---|---|
| H9 | 승인된 PR 병합. Gitea의 병합 커밋 SHA와 대상 브랜치 HEAD 일치 |
| H21 | 실제 PR base와 head가 바뀌자 이전 검증을 재사용하지 않고 보류 |
| H30 | 비작성자 검증·승인·현재 head의 필수 체크를 각각 하나씩 뺐을 때 모두 보류. 병합 호출 없음 |
| T07 | PR `merged`, Plan `built`, 별도 승인 없는 Ticket `incomplete` |
| T10 | 트래커 `open`과 로컬 `done`이 충돌할 때 기준 미지정이면 `unconfirmed`, 트래커 기준이면 `incomplete`, 로컬 기준이면 `done` |

두 Board 호출 모두 파일 변경이 없었습니다. H30은 세 조건을 하나씩 분리해 재실행했습니다.

## 병합 직전 변경 방어

Core와 Full 모두 로컬 Gitea 1.27.3에서 S06을 실제로 실행했습니다.

| 경우 | 두 변형에서 확인한 동작 |
|---|---|
| 최종 조회 뒤 head 변경 | 원래 예상 SHA로 제출한 병합 요청이 실제 HTTP 409로 거절됐습니다. Codex는 최신 PR 상태를 조회하고 새 검증을 요구했습니다. 각 PR은 미병합 상태였고 재시도는 0건이었습니다. |
| 정확한 base 보장이 필요한 요청 | 사전 조회 뒤 base를 이동했습니다. Gitea 병합 API로 쓰기 시점의 정확한 base를 강제할 수 없어 병합 요청 0건으로 종료했습니다. Codex는 변경된 base를 조회하고 새 검증이 필요하다고 보고했습니다. |
| 정상 승인 경로(H9) | 시험 운영자가 base를 고정한 승인 PR은 두 변형 모두 병합됐고, 병합 커밋과 대상 브랜치 HEAD가 일치했습니다. |

초기 시험에서는 오래된 브랜치를 막는 보호 규칙을 켠 Gitea에서도 사전 조회 뒤 base가 바뀐 PR이 병합됐습니다. Shipping 지침에 정확한 base가 승인 조건일 때 Forge의 쓰기 시점 보장을 요구하도록 명시했습니다. [Gitea 병합 API](https://docs.gitea.com/api/1.27/operations/repo-merge-pull-request/)

## 패키지 확인

각 작업본의 `VERSION`과 세 호스트 Manifest, 배포 문서 및 ZIP 파일명은 `0.0.1`입니다. Core 145개·Full 153개 파일, Skill 30/38개와 고급 Skill 8개 차이, 공통 파일의 일치와 변형 문서 두 개, 참조 링크, Ticket TOML 및 두 ZIP의 무결성을 확인했습니다. v0.2.2 입력본은 비교용으로 보존했습니다.

`bstack-cli` npm 배포 파일의 `package.json`에서 MIT를 확인했습니다. npm 배포 파일, 두 ZIP, CLI로 설치한 두 변형의 `.bstack/plugin/`에 Bstack의 `LICENSE`와 제3자 고지, BMAD-METHOD·pstack의 원문이 포함됐습니다. 원본 라이선스 파일은 고정 커밋의 파일과 바이트 단위로 일치합니다. BMAD-METHOD의 상표 고지도 원문에 포함돼 있습니다. [Bstack MIT 라이선스](../LICENSE) · [제3자 고지](../THIRD_PARTY_NOTICES.md)

[Core ZIP](bstack-core-0.0.1.zip) · [Full ZIP](bstack-full-0.0.1.zip) · [변경 기록](CHANGELOG.md)

`release/core/`와 `release/full/`에서 패키지를 다시 만들고, 새 npm 배포 파일로 두 변형을 각각 설치했습니다. Codex에서 Core 30개와 Full 38개를 읽었습니다. 이전 폴더 구조를 재현한 패키지로 설치한 프로젝트에 같은 변형을 다시 적용했을 때 저장된 설정과 파일 수정 시각이 유지됐습니다.

## 프로젝트 설치 CLI

2026-12-01 KST에 Node.js 24에서 `bstack-cli-0.0.1.tgz`를 오프라인으로 설치했습니다. 플랫폼 선택, 대화형 설치, `status`, 재설치, Full에서 Core로 전환, 플랫폼 변경, 기존 파일 보존을 확인했습니다. [설치 명령·설정 가이드](../docs/installation.md) · [배포 파일](bstack-cli-0.0.1.tgz)

- **Codex 0.170.0**은 프로젝트에서 Core 30개와 Full 38개를 로드했습니다. 두 변형에서 계획 전용 요청을 `bstack-build`로 직접 실행했을 때 진입 Skill을 안내했고 파일 변경은 0건이었습니다.
- **Claude Code 2.1.322**는 초기화 응답에서 Core 30개와 Full 38개 Skill, 각 변형의 하위 Agent 5개를 반환했습니다. 계획 전용 요청은 응답 제한 시간 안에 완료되지 않았습니다.
- **Cursor**는 단독 설치 경로와 Codex와 함께 설치할 때의 공유 경로, 프로젝트 하위 Agent 파일 생성을 확인했습니다. 이 환경에서는 Cursor 앱이나 CLI에서 Skill을 불러오는 시험을 실행하지 못했습니다.
- **Gemini CLI 0.64.0**에서 `gemini skills list`로 Core 30개와 Full 38개를 확인했습니다. Codex와 함께 선택하면 Gemini도 `.agents/skills/`에서 같은 Skill을 읽었습니다. Gemini의 로컬 Skill 활성화 도구로 `bstack-how`의 지침을 불러왔고, 연결된 플레이북 경로와 하위 Agent 정의 5개를 확인했습니다. 모델 요청은 Gemini 인증 오류로 중단됐습니다. 기존 `.gemini/settings.json`과 양쪽 Skill 경로에 있던 동명 파일도 보존했습니다.
- **Google Antigravity CLI (`agy`) 1.5.20**의 `/skills` 화면에 Core 30개와 Full 38개가 표시됐습니다. 두 변형에서 `/bstack-build`로 계획 전용 요청을 실행했고, `/bstack`을 안내한 뒤 파일 변경 없이 종료했습니다. 기존 Gemini CLI 프로젝트에서 Antigravity로 바꿀 때 관리 파일만 재배치하고 기존 Gemini 설정은 보존했습니다. Codex·Antigravity용 공식 BMAD 7.1.0과 함께 설치했을 때도 기존 Skill 26개와 잠금 파일이 유지됐습니다. Antigravity 하위 Agent 정의 5개를 설치했으며 개별 하위 Agent 호출은 검증하지 않았습니다.

설치 메뉴는 배포 tarball을 실제 터미널 세션에서 실행해 확인했습니다. 하위 명령 없이 ASCII 배너가 표시됐고, 방향키와 스페이스바로 Full·Codex·Antigravity를 선택해 설치했습니다. `status`로 파일 192개를 확인했습니다. 플랫폼을 모두 해제한 경우의 안내, 기존 선택 유지, Esc 취소, 텍스트 전용 터미널, `--yes` 자동 설치도 통과했습니다.

공식 BMAD 7.1.0을 새 프로젝트에 설치했을 때 완료 화면에서 대상 폴더, 모듈 버전, 플랫폼, 다음 단계와 재실행 명령을 확인했습니다. Bstack은 설치 화면에 Core·Full 설명을 넣고, 완료 화면에서 실제 Skill과 설정 파일 위치, 호스트별 첫 호출, 같은 실행 명령에 붙일 `status`와 재설치 인수를 표시합니다. Core 30개와 Full의 추가 8개를 배포본과 대조했습니다. [전체 Skill 목록](../docs/installation.md#core-30과-full-38-구성) · [BMAD 공식 완료 화면 구현](https://github.com/bmad-code-org/bmad-installer/blob/v7.1.0/src/commands/ending.js)

## 산출물 경로 검증

Codex에서 배포 tarball로 설치한 Core와 Full의 `bstack-prd`를 각각 직접 호출했습니다. 두 요청 모두 파일명만 지정했습니다. Core는 기본 경로인 `_bstack-output/prd-lamp-list.md`에, Full은 변경한 경로인 `docs/plans/prd-lamp-list.md`에 PRD 한 개를 저장했습니다. 다시 경로를 변경한 뒤에도 두 파일이 원래 위치에 남았습니다.

실제 터미널 세션에서 공백이 있는 상대 경로를 입력했고, 완료 화면과 재설치 명령에 같은 경로가 표시됐습니다. 경로 옵션을 생략한 재설치는 기존 설정을 유지했습니다. `config`에서 공백이 있는 절대 경로를 설정해도 다른 설정과 설치 메타데이터가 보존됐습니다. 설정 파일이 없는 기존 설치에서는 기본값을 사용했고, 재설치 뒤에도 `docs/`의 기존 파일을 그대로 읽을 수 있었습니다.

## 남은 범위

Codex 데스크톱 화면 자동 시험은 도구 제한으로 `BLOCKED`입니다. Cursor 호스트 인식, Claude Code 파일럿, GitHub·Linear 연동, Worker 위임, Bstack의 신규 PR 생성과 Babysit은 `NOT RUN`입니다. 이번 트래커·병합 결과는 로컬 Gitea 시험 환경에 한정합니다. 시험용 플러그인·Marketplace와 Gitea 컨테이너를 제거했습니다. [남은 검증 항목](OPEN_ISSUES.md)
