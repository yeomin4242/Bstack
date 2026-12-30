# 아이디어를 구현 계획으로 만들기

[English](planning.md) · [사용 가이드](../usage.ko.md)

제품 결정을 받아야 하거나 여러 변경을 묶어 진행할 때 이 흐름을 사용합니다. 이슈, 메모, 합의한 브리프, 기존 티켓 중 있는 자료부터 가져옵니다. 기존 코드베이스(Brownfield)에서 방향이나 트레이드오프가 모호하다면 용어가 불분명할 때 `bstack-reframe`을 거치고, Plan이나 Epic 전에 `bstack-grill`(단일 세션 `decision-brief`, 대형 멀티세션은 Wayfinder `map.md` 모드)로 안개부터 걷어냅니다. 재현 방법과 범위가 분명한 작은 버그는 [구현](build.ko.md)부터 시작할 수 있습니다.

```mermaid
flowchart TD
    accTitle: 아이디어에서 승인된 티켓의 구현 계획까지
    accDescr: 요구사항을 확정하고 Epic과 Story를 만든 뒤, 코드 변경 없이 계획을 저장합니다.
    Start([기능 아이디어 또는 기존 작업]) --> Existing{승인된 티켓이 있나요?}
    Existing -->|네| Plan["bstack · 계획만 요청"]
    Existing -->|아니요| Settled{요구사항에 합의했나요?}
    Settled -->|네| Epic["bstack-tickets · Epic 초안 작성"]
    Settled -->|아니요| PRD["bstack-prd · 요구사항 초안 작성"]
    PRD --> Product{PRD를 승인했나요?}
    Product -->|아니요| Decision([결정이나 승인 대기])
    Product -->|네| Epic
    Epic --> Scope{Epic 범위에 합의했나요?}
    Scope -->|아니요| Decision
    Scope -->|네| Refine["bstack-tickets · Epic 구체화"]
    Refine --> Stories["bstack-tickets · 작업 단위로 분할"]
    Stories --> Story{구현할 작업을 승인했나요?}
    Story -->|아니요| Decision
    Story -->|네| Plan
    Plan --> Draft([티켓 옆에 계획 초안 저장])
```

## 이렇게 요청합니다

1. **요구사항 정하기.** `bstack-prd`에 “저장된 북마크 제목을 바꾸는 기능의 PRD를 써줘. URL은 그대로 두고, 새로고침 뒤에도 새 제목이 보여야 해. 검색과 폴더 기능은 범위에서 빼고 `prd-bookmarks.md`로 저장해줘”라고 요청합니다. 초안을 읽고 남은 결정을 정리한 뒤 승인합니다.
2. **구현할 티켓 고르기.** `bstack-tickets`(Sofia)에 승인한 자료를 주고, Epic 초안에 목표·범위·인수 조건을 적어 달라고 요청합니다. 범위를 확인해 Epic을 구체화한 뒤 작업 단위로 나눕니다. 구현할 작업의 `verify`에 실제로 실행할 확인 방법이 있는지 살펴보고 승인합니다.
3. **계획만 저장하기.** `bstack`에 “`_bstack-output/initiative-bookmarks/tickets/epic-bookmark-titles/tickets/tickets.toml#1`의 구현 계획만 작성해줘. 계획을 저장한 뒤 멈춰”라고 요청합니다.

## 구현 단계에 넘길 것

계획을 검토한 뒤 `bstack-build`를 선택하고 “`<계획 파일 경로>`의 승인된 내용을 구현하고 인수 조건을 검증해줘”라고 요청합니다. 티켓이 있다면 경로와 번호도 함께 전달합니다. 예제의 `#1`은 그 티켓 파일 안의 작업 번호입니다.

범위가 이미 정해져 있고 한 번에 진행하려면 `bstack`에 “구현 계획을 저장하고 그 계획대로 지금 구현해줘”라고 요청합니다. Poteto 모드의 Build가 저장한 계획을 이어받습니다. 계획을 먼저 검토하겠다고 요청하면 저장한 뒤 멈춥니다.

아직 선택이 남았다면 Full의 `bstack-party`를 사용합니다. Party는 관련 하위 에이전트에 의견을 요청하고 누가 참여했는지 알려줍니다. 현재 세션이 대신 검토한 관점은 결과에 따로 표시합니다. 선택을 마친 뒤 결정한 내용을 `bstack`에 전달해 계획으로 옮깁니다.

Antigravity의 print 모드에서 `PENDING`을 받으면 `agy --conversation <conversation-id>`로 같은 대화를 열어 남은 결과를 모아 달라고 요청합니다. 상위 대화 ID는 JSON 출력이나 `agy conversations list`에서 확인할 수 있습니다. 대화형 세션에서는 `/agents`로 아직 작업 중인 에이전트를 확인합니다.

[Bstack 티켓 구조 예제](../../release/core/templates/ticket-tree-examples.md) · [구현과 재개 흐름](build.ko.md) · [BMAD 기획 가이드](https://docs.bmad-method.org/plan/plan-the-work/)
