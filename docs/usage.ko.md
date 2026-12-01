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

코딩 도구에서 스킬을 선택합니다. 이름을 지정해 실행하면 해당 단계의 결과를 받고 끝납니다. 어디서 시작할지 모르거나 여러 단계를 한 번에 맡기려면 `bstack`에 원하는 범위를 적습니다. 중간에 결정이나 승인이 필요하면 그 단계에서 멈춥니다. [설치 안내](installation.md) · [도구별 실행 방법](../README.ko.md#빠른-시작)

| 하고 싶은 일 | 스킬 |
| --- | --- |
| 기존 코드가 어떻게 동작하는지 확인 | `bstack-how` |
| 아이디어 탐색 또는 메모로 제품 브리프 작성 | `bstack-brainstorm` 또는 `bstack-brief` |
| 제품 요구사항 초안 작성·수정 | `bstack-prd` |
| Epic 범위 확정 및 구현 단위로 분할 | `bstack-epics`로 범위를 정한 뒤 `bstack-stories` |
| 승인된 티켓의 계획만 작성 | `bstack` |
| 구현·수정·재개 | `bstack-build` |
| 코드 검토 또는 실제 동작 확인 | 변경점 검토는 `bstack-code-review`, UI·API·CLI 실행 검증은 `bstack-verify` |
| 열린 PR의 상태 확인 또는 병합 | 상태 확인은 `bstack-babysit`, 승인된 병합은 `bstack-ship` |
| 티켓 현황 조회 또는 승인된 완료 결정 기록 | `bstack-tickets` |

[Core 스킬 목록](../release/core/CATALOG.md) · [Full 스킬 목록](../release/full/CATALOG.md)

## Poteto 모드로 구현하기

현재 세션에서 `bstack-build`를 선택하고 계획 파일 경로를 전달합니다. Build가 Poteto 모드에서 구현 범위를 정해 `bstack-poteto` 하위 에이전트에 맡깁니다. 현재 세션이 변경 내용을 검토하고 인수 조건을 직접 확인한 뒤 계획에 결과를 기록합니다. [도구별 호출 방법](installation.md#poteto-모드와-구현-위임) · [계획과 구현 예제](workflows/planning.ko.md)

## 다음 세션에 작업 넘기기

티켓 파일의 경로와 ID, 계획 파일 경로, 마지막 검증 결과를 함께 전달합니다. 진행 전에 결정해야 할 사항이 남았다면 같이 적습니다.

새 산출물의 기본 위치는 `_bstack-output/`입니다. `npx bstack-cli config`로 현재 설정을 확인하고, `npx bstack-cli config --output-folder docs`로 새 파일의 저장 위치를 바꿀 수 있습니다. 기존 파일은 원래 위치에서 이어서 사용합니다. [산출물 경로 설정](installation.md#산출물-경로-설정)

기획과 티켓 인계는 BMAD의 단계 구성을, 구현과 PR 처리는 pstack의 실행 검증과 PR 작업 구분을 참고했습니다. [BMAD 기획 가이드](https://docs.bmad-method.org/plan/plan-the-work/) · [pstack 검증 및 병합 가이드](https://github.com/cursor/plugins/blob/main/pstack/docs/guide/06-verify-and-ship.md)
