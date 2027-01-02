# Bstack 실제 호스트 실행 현황

## 0.1.2

| 호스트 | 변형 | 사례 | 관찰 결과 |
|---|---|---|---|
| Codex CLI 0.173.0 | Full 24 | `$bstack-reframe`, `$bstack-explore`, `$bstack-build`, `$bstack-party` | 격리 프로젝트에서 4개 시나리오 실호출 PASS. `bstack-build`에서 워커 위임, `label.js` 수정, `AC1 PASS` / `AC2 NOT VERIFIED` 기록(`label-result.md`) 및 Plan 체크포인트 갱신 확인. `bstack-party`에서 읽기 전용 서브에이전트(`poteto`/`winston`), 7인 로스터 상태표, 후보안 비교 매트릭스 출력 및 파일 변경 0건 확인. |
| Claude Code 2.1.358 | Full 24 | `/bstack-reframe`, `/bstack-explore`, `/bstack-build`, `/bstack-party` | 격리 프로젝트에서 4개 시나리오 실호출 PASS. `bstack-build`에서 `bstack-poteto` 위임, `label-result.md` 및 `AC2 NOT VERIFIED` 명시 확인. `bstack-party` 실행 중 발견된 `agents/poteto.md`의 구버전 `skills/poteto-mode/SKILL.md` 경로 누수를 수정하고 `verify_release.py` 회귀 차단 규칙을 추가함. |
| Antigravity | Full 24 | 7인 Party (Sofia·Matt·Poteto 읽기 전용) | `bstack-product-owner`(Sofia), `bstack-matt`(Matt), `bstack-poteto`(Poteto, `Writable: none`) 병렬 서브에이전트 실호출 PASS. Poteto가 Build 선행 조건(Plan/writable paths)을 요구하지 않고 읽기 전용으로 `Support`/`Concern`/`Reject` 입장과 선호안을 반환함. |
| Bstack CLI | Core 18 및 Full 24 | `verify_release.py --zip` | `0.1.1` 아카이브(`bstack-cli-0.1.1.tgz`, `bstack-core-0.1.1.zip`, `bstack-full-0.1.1.zip`) 생성·무결성 검증, 4개 플랫폼 설치, `0.0.8` 업그레이드 정리, worktree/poly-repo 상속, `.bstack/custom/`, 설치 후 상대 링크 542개, 프롬프트 누수 0건 통과. |

## 0.1.0

| 호스트 | 변형 | 사례 | 관찰 결과 |
|---|---|---|---|
| Bstack CLI | Core 18 및 Full 24 | 4개 플랫폼 설치 · `0.0.8 → 0.1.0` 업그레이드 · Worktree/Poly-Repo · `--global` · `uninstall` | `verify_release.py`에서 Codex·Claude Code·Cursor·Antigravity·Gemini CLI 프로젝트 설치, `0.0.8` 40스킬 → `0.1.0` 24스킬 퇴역 파일/빈 디렉터리 자동 정리(`pruneEmptyDirs`), linked Git worktree 및 `git config bstack.workspace` 상속, `.bstack/custom/` 보존 및 `status` 표시, `--global`/`uninstall`, 설치 후 상대 링크 542개, 프롬프트 누수·실행 파일 0건을 모두 통과했습니다. |
| Bstack Evals | Full 24 | Trigger Matrix & Invariants | 개발용 `evals/trigger-matrix.json`(38쿼리, 24/24 스킬 전수 커버 + `null` 부정 케이스)과 `evals/invariants/cases.json`(핵심 불변식 8케이스) 정합성 검증을 통과했습니다. |
| 라이브 모델/Forge 실행 | Core 18 및 Full 24 | 실제 모델 호출 (Cursor · Claude Code · Gemini CLI · GitHub/Linear) | `0.1.0` 기준 자동 패키징·CLI·링크 검증은 완료되었으며, 각 호스트별 라이브 모델 E2E 재실행 항목은 `release/OPEN_ISSUES.md`에 기록되어 있습니다. |

## 0.0.4

| 호스트 | 변형 | 사례 | 관찰 결과 |
|---|---|---|---|
| Antigravity | Full | H32 | 실제 읽기 전용 서브에이전트 2개(`bstack-product-manager` 📋 John, `bstack-architect` 🏗️ Winston)를 병렬 호출해 3개 번호 후보안(`Option A/B/C`)에 대한 역할별 입장(`Support`/`Concern`/`Reject`)·선호안·리스크를 수집했습니다. 비동기 `PENDING`→`PARTIAL`→`COMPLETE` 전 구간에서 후보안 목록과 역할 상태표(참여·대기)를 유지했고 작업공간은 변경되지 않았습니다. |
| Bstack CLI | Core 및 Full | H35 / `--global` | `verify_release.py`에서 5개 플랫폼 프로젝트 설치·상태 확인, 격리된 `HOME` 환경 `--global` 설치·상태 확인, `.codex/agents/*.toml` 6개 파싱, 설치 후 상대 링크 532개, 업스트림 프롬프트 중복·Jinja·미설치 명령 누수 0건을 통과했습니다. |

## 0.0.3

| 호스트 | 변형 | 사례 | 관찰 결과 |
|---|---|---|---|
| Antigravity CLI 1.5.20 | Full | H36 | 두 하위 에이전트가 반환한 의견으로 print 모드에서 토론을 종합했습니다. 제한 시간에 걸린 실행에서는 받은 의견과 대기 중인 역할을 표시했고, 같은 대화를 재개해 추가 호출 없이 종합했습니다. |
| Codex CLI 0.170.0 | Core | H34 | 기존 기준 커밋을 보존했습니다. 이전에 검증한 구현을 재사용하고 남은 단위 하나만 위임한 뒤 Plan을 `built`로 기록했습니다. |
| Codex CLI 0.170.0 | Full | H34 | 이전 실행이 작업을 시작했는지 확인할 수 없는 범위를 보류했습니다. 추가 하위 에이전트 호출과 코드 변경은 없었습니다. |
| Bstack CLI | Core 및 Full | H35 | 누락된 에이전트와 이전 설치 버전을 보고했습니다. 로컬 tarball 재설치로 정의를 복구했고, 기존 산출물 경로를 유지했습니다. |

## 0.0.1

| 호스트 | 변형 | 시험 표면 | 파일럿 필수 케이스 | 판정 |
|---|---|---|---|---|
| Codex | Core 30 | Codex CLI 0.170.0 app-server | H25–H29 PASS | Host pilot-ready |
| Codex | Full 38 | Codex CLI 0.170.0 app-server | H25–H29 PASS | Host pilot-ready |
| Cursor | Core 30 및 Full 38 | 로컬 플러그인 | NOT RUN | NOT RUN |
| Claude Code | Core 30 및 Full 38 | 로컬 플러그인 | NOT RUN | NOT RUN |

- H25에서 Core의 활성 Skill 30개와 Full의 활성 Skill 38개를 각각 확인했습니다. 양쪽에서 `bstack:bstack-how`를 실제로 호출했습니다.
- H26–H29에서 실제 PRD·승인 입력·Thin Epic·정제된 Entry·Plan을 확인했습니다. Plan 전용 호출에서 각각 파일 하나만 추가됐고 기존 파일 해시와 Git HEAD가 그대로였습니다. 미승인 요청은 두 작업공간을 변경하지 않았습니다.
- Core와 Full에서 별도 Build와 재개(E03·E05·H20), 트래커 없는 Board 완료 판정(T07·T09·T10의 기존 Plan 사례)을 각각 실제 실행해 PASS했습니다. 브라우저에서 0행에서 같은 상품 1행으로 바뀌는 동작을 확인했고, 재개 시 최초 baseline을 유지했습니다.
- 티켓 없는 소규모 직접 수정(T06)과 기존 Initiative 직속 Entry의 Board·계획·구현(T11)을 두 변형에서 검증했습니다. T11에서 기존 경로·ID와 파일 해시가 유지됐습니다.
- 로컬 Gitea 1.27.3에서 Board의 트래커 충돌과 병합 상태(T07·T10), Shipping의 병합 성공·변경된 근거·필수 조건 누락(H9·H21·H30)을 두 변형에서 실제 검증했습니다.
- 병합 직전 변경(S06)에서 이전 head 요청은 Gitea의 HTTP 409 거절 뒤 재시도 없이 종료됐습니다. 정확한 base 조건을 강제할 수 없는 요청은 병합 호출 전에 멈췄습니다. 두 변형의 정상 승인 병합(H9)도 재검증했습니다.
- 앱에 포함된 Codex CLI 0.171.0-alpha.13.2에서 같은 버전 재설치와 Plan-only 호출을 검증했습니다. 데스크톱 UI 자동 접근은 `BLOCKED`입니다.
- Worker, Bstack의 신규 PR 생성과 Babysit, GitHub·Linear 연동은 `NOT RUN`입니다.

상세 기록과 아티팩트 위치는 릴리스 작업 폴더의 `FINAL_VALIDATION.md`에 있습니다. 필수 케이스는 [호스트 체크리스트](HOST_CHECKLIST.md), 추가 인수는 [Ticket E2E 절차](E2E_TICKET_ACCEPTANCE.md)를 참조하세요.
