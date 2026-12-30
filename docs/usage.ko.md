# Bstack 사용법

[English](usage.md)

## 작업별 흐름도

지금 갖고 있는 자료에 맞춰 흐름을 고릅니다. 재현 방법이 분명한 작은 버그는 바로 고칠 수 있습니다. 제품 결정을 받아야 하거나 여러 티켓에 걸친 작업이라면 먼저 계획을 세웁니다.

| 현재 상황 | 다음 단계 |
| --- | --- |
| 아이디어나 브리프가 있거나, 승인된 티켓의 계획이 필요함 | [기획과 구현 계획](workflows/planning.ko.md) |
| 승인된 작업, 중단한 계획 또는 재현 가능한 버그가 있음 | [구현·재개·검증](workflows/build.ko.md) |
| 검증한 브랜치나 열려 있는 PR이 있음 | [PR 생성·상태 확인·병합](workflows/pull-request.ko.md) |
| 티켓 상태를 확인하거나 결과를 인수할 차례임 | [티켓 상태 확인과 완료](workflows/ticket-completion.ko.md) |

## 작업에 맞는 스킬 고르기

코딩 도구에서 스킬을 선택합니다. 18/24개 스킬을 전부 외울 필요는 없습니다. 평소에는 `/bstack`을 기본 입구로 두고 자주 쓰는 핵심 4~5개(`bstack-grill`, `bstack-build`, `bstack-code-review`, `bstack-ship`, 낯선 도메인은 `bstack-reframe`)만 익히면 충분합니다. 이름을 지정해 실행하면 해당 단계의 결과를 받고 끝납니다. [설치 안내](installation.md) · [도구별 실행 방법](../README.ko.md#빠른-시작)

| 하고 싶은 일 | 스킬 |
| --- | --- |
| 모호한 일상어 설명을 전문 용어·프레임으로 1턴 재정의 | `bstack-reframe` |
| 기존 코드 동작·히스토리·영향도·단계별 코드 투어 | `bstack-explore` (`how`, `why`, `impact`, `walkthrough`) |
| 기존 코드베이스(Brownfield)에서 모호한 방향·결정 확정 | `bstack-grill` (단일 세션 `decision-brief`, 대형 멀티세션은 Wayfinder 모드) |
| Bstack 설정 · 레포 규칙(`AGENTS.md`) 정리 · 커스터마이즈 | `/bstack setup`, `/bstack context`, `/bstack customize` |
| 아이디어 발산/가정 공격 또는 메모로 제품 브리프 작성 | `bstack-brainstorm` (Brainstorm/Forge) 또는 `bstack-brief` |
| 인용 근거 조사(Deep Recon v7.3)·문서 압축(Distill)·분할(Shard) | `bstack-research` |
| 제품 요구사항 초안 작성·수정 | `bstack-prd` |
| Epic/Story 분할 · 티켓 현황 · 변경 재계획 · 회고 | `bstack-tickets` (Sofia 통합) |
| 승인된 티켓의 계획만 작성 | `bstack` |
| 구현·수정·블랙박스 E2E/API 테스트(`TEST`-only)·단순화 | `bstack-build` |
| 코드/PR 검토(BMAD v7.3) · 문서 검토 · 실제 동작 검증 | `bstack-code-review`, UI·API·CLI 검증은 `bstack-verify` |
| 여러 역할 관점으로 선택지 비교·토론 (Full) | `bstack-party` |
| 열린 PR의 상태 확인 또는 병합 | 상태 확인은 `bstack-babysit`, 승인된 병합은 `bstack-ship` |
| 반복 실수를 타입·린트·CI 가드레일로 경화 (또는 Reflect) | `bstack-correct` |

[Core 스킬 목록](../release/core/CATALOG.md) · [Full 스킬 목록](../release/full/CATALOG.md)

## 기존 코드베이스(Brownfield)에서 시작하기

기존 코드 전체를 미리 문서화할 필요 없이, 변경 규모에 맞춰 아래 순서로 진입합니다.

1. **레포 규칙·검증 기반 확보 (레포당 1회, 선택):** `AGENTS.md`가 없거나 오래됐으면 `/bstack context`로 핵심 규칙·테스트 명령을 채택하고, 앱/CLI/API를 실제로 구동해 검증할 수단이 없으면 `bstack-verify`로 검증 절차를 만들어 둡니다.
2. **구현 전에 안개 걷기:**
   - 낯선 도메인을 일상어로 설명한 상태라면 → `bstack-reframe` (1턴 전문 용어 번역 + 문제 정의 재작성)
   - 단일 세션에서 방향·트레이드오프 확정 → `bstack-grill` (Matt이 코드 팩트를 직접 조회하고 Frontier 라운드 질문으로 결정을 확정)
   - 여러 세션에 걸친 대형 개편 → `bstack-grill` Wayfinder 모드 (`_bstack-output/wayfinder/<slug>/map.md`에 핵심 결정 지도를 관리하고 완료 시 Poteto·Winston·Sofia로 인계)
3. **중규모 이상은 Plan으로 한 번 끊고 `bstack-build`:**
   - 작고 명확한 버그/수정 → 바로 `bstack-build` (`*-result.md`에 AC별 검증 증거와 미실행 항목 `NOT VERIFIED` 기록)
   - 중규모 이상·경계 변경 → `/bstack`으로 Plan만 먼저 저장해 검토한 뒤 `bstack-build` 실행
4. **반복 실수 구조화:** 같은 레포 함정을 두 번 밟으면 말로 고치지 말고 `bstack-correct`로 타입·린트·테스트에 반영합니다.

## Party 모드로 후보안 비교하기 (Full)

결정이 갈리는 제품·설계 안건에는 `bstack-party`를 호출합니다. Party는 항상 아래 5블록을 출력해 참여 역할이나 후보안이 누락되지 않게 합니다.

1. **안건 및 번호가 붙은 후보안(`Option A`, `Option B`, `Option C`...)** — 사용자가 선택지를 주지 않은 열린 질문이어도 대조적인 후보안 2~4개를 먼저 정리합니다.
2. **참여 역할 후보군 및 상태표** — 7개 페르소나 전체(Mary 📊 Analyst, John 📋 PM, Winston 🏗️ Architect, Sally 🎨 UX, **Sofia 🎯 PO**, **Matt 🧭 Brownfield**, **Poteto 🥔 Engineering · Party 내 읽기 전용**) 중 참여(`ACTIVE`)·대기(`STANDBY`) 역할을 표시합니다. 범위·분할·우선순위·재계획/출시 기준 안건에는 **Sofia**가, Brownfield/레거시 안건에는 **Matt**가, 개발·구현·리팩토링·검증 안건에는 **Poteto**가 기본 참여합니다.
3. **라운드테이블 토론** — 각 페르소나가 서로의 논점에 직접 반박·보완하며 의견을 제시합니다.
4. **후보안 비교 매트릭스** — 모든 후보안에 대한 역할별 찬반·트레이드오프·근거 공백을 한 표로 정리합니다.
5. **의사결정 핸드오프** — 최종 선택을 사용자(또는 PO)에게 넘기고, 선택한 안건을 `bstack` 계획이나 `bstack-tickets`로 연결합니다.

호스트에 `bstack-<role>` 네이티브 하위 에이전트가 등록되어 있지 않으면 일반 읽기 전용 워커(`fallback-worker`)에 `agents/<role>.md`를 전달해 자동 폴백하며, 하위 에이전트 호출 자체가 불가하거나 `--mode session`을 지정하면 `SIMULATED (session mode)`로 명시하고 단일 세션 토론으로 진행합니다. 비동기 조기 반환(`PENDING`/`PARTIAL`) 시에도 후보안 목록과 역할 상태표, 이미 도착한 의견을 반드시 출력합니다.

## Poteto 모드로 구현하기

현재 세션에서 `bstack-build`를 선택하고 계획 파일 경로를 전달합니다. Build가 Poteto 모드에서 구현 범위를 정해 `bstack-poteto` 하위 에이전트에 맡깁니다. 현재 세션이 변경 내용을 검토하고 인수 조건을 직접 확인한 뒤 `*-result.md`(미실행 항목은 `NOT VERIFIED` 명시)와 계획에 결과를 기록합니다. [도구별 호출 방법](installation.md#poteto-모드와-구현-위임) · [계획과 구현 예제](workflows/planning.ko.md)

## 작게 시작하고, 원칙으로 조향하고, 공유 어휘 쌓기

Bstack은 무거운 전체 파이프라인을 강제하지 않습니다. 작업 크기에 맞는 최소 단계만 꺼내 쓰세요:

- **작고 명확한 수정:** 바로 `bstack-build`
- **모호한 기존 코드(Brownfield):** `bstack-reframe`(용어 정리가 필요할 때) → `bstack-grill` → `bstack-build`
- **여러 스토리·팀 협업:** 규모가 커질 때만 `bstack-brief`(PRFAQ) · `bstack-prd` · `bstack-ux` · `bstack-architecture` · `bstack-tickets` 계층을 얹기
- **코드 전 10초 재진술 습관:** 지저분한 이슈 스레드나 긴 요구사항을 던질 때는 *"코드 건드리지 말고 핵심 문제를 네 말로 평이하게 한 번만 다시 말해봐"*로 오해를 1턴 만에 잡으세요.
- **24개 원칙 이름으로 중간 조향하기:** 작업 도중 에이전트가 엇나갈 때 길게 설명하지 말고 `engineering/principles/`의 원칙 이름 1줄로 즉시 궤도를 잡을 수 있습니다:
  - `subtract before you add` (추상화 추가 전에 불필요한 복잡성·죽은 코드부터 덜어내기)
  - `fix root causes` (증상 땜질 멈추고 근본 원인 해결)
  - `prove it works` (추측 금지, 실제 표면에서 실행 증거 제시)
  - `test behavior not implementation` (내부 구현/목(mock)이 아니라 외부 관찰 계약 테스트)
  - `separate before serializing shared state` (락으로 직렬화하기 전에 worktree/상태 분리)
- **프로젝트 공유 어휘(`GLOSSARY.md`) & `.bstack/custom/`:** 레포 고유 도메인 용어는 `bstack-grill`이나 `/bstack context`에서 `GLOSSARY.md`에 누적하고, 팀/개인 규칙은 업그레이드 안전한 `.bstack/custom/`에 두세요.

## 다음 세션에 작업 넘기기

티켓 파일의 경로와 ID, 계획 파일 경로, 마지막 검증 결과를 함께 전달합니다. 진행 전에 결정해야 할 사항이 남았다면 같이 적습니다.

새 산출물의 기본 위치는 `_bstack-output/`입니다. `npx bstack-cli config`로 현재 설정을 확인하고, `npx bstack-cli config --output-folder docs`로 새 파일의 저장 위치를 바꿀 수 있습니다. 기존 파일은 원래 위치에서 이어서 사용합니다. [산출물 경로 설정](installation.md#산출물-경로-설정)

기획과 티켓 인계는 BMAD의 단계 구성을, 구현과 PR 처리는 pstack의 실행 검증과 PR 작업 구분을 참고했습니다. [BMAD 기획 가이드](https://docs.bmad-method.org/plan/plan-the-work/) · [pstack 검증 및 병합 가이드](https://github.com/cursor/plugins/blob/main/pstack/docs/guide/06-verify-and-ship.md)
