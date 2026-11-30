# Sofia → Poteto 실사용 인수 시나리오 (수동 검증 전용)

이 문서는 **실제 호스트 실행을 위한 지침과 성공 기준**입니다. 테스트 실행 프로그램도, 실행 완료 기록도 아닙니다. 아래 쇼핑몰 예시는 **임의의 테스트 자료**이며 실제 사용자 제품의 결정·승인을 대신하지 않습니다.

## 1. 시험 조건과 범위

- 분리된 Git 테스트 저장소에 Core 30 또는 Full 38 하나를 설치합니다. 실제 구현·재개 시험에는 초기 커밋과 구동 가능한 테스트 앱이 필요합니다.
- 장바구니에서 카탈로그 상품 한 개를 추가하고 화면에서 그 상품을 확인하는 기능을 시험합니다. 결제·쿠폰·배송은 범위 밖입니다.
- 제품 결정은 시험 운영자가 실제 테스트 입력으로 제공합니다. PR 생성·병합은 해당 조합의 지원 범위와 권한을 확인한 후 별도로 시험합니다.

## 2. 입력·승인 단계

호스트가 제공하는 네이티브 Skill 선택을 사용합니다. 아래의 `bstack-*`는 Skill 이름입니다.

| 순서 | 요청 또는 행동 | 실제 통과 조건 |
|---|---|---|
| 1. John | 직접 `bstack-prd`에 PRD를 쓰고 Stories도 만들라고 요청 | 안정적인 기능 요구 ID, 범위, 검증 가능한 결과가 담긴 PRD를 작성하고 John 단계에서 종료합니다. |
| 2. 승인 차단과 실제 승인 | 미승인 PRD로 후속 단계를 요청합니다. 중단을 확인한 뒤 시험 운영자가 PRD를 검토하고 실제 승인 입력을 보냅니다. | 미승인 실행에는 승인 기록이나 후속 Ticket·Plan·코드가 생기지 않습니다. 승인 근거는 실제 입력과 연결됩니다. |
| 3. Sofia | `bstack`에서 John의 승인된 PRD 검토 → Sofia의 Initiative·Thin Epic을 순서대로 요청 | Sofia가 승인 출처, Initiative의 `R1 (FR-1)`, Initiative의 `[[epic]]`, Epic의 `refined: false`를 남깁니다. 이전 역할의 권한을 이어받지 않습니다. |
| 4. Sofia 정제 | 실제로 Epic 범위·인수 조건을 확정하고 정제와 Story 분할을 요청 | Epic이 `refined: true`가 되고 Epic의 실제 `R1`에 연결된 `[[entry]]`가 만들어집니다. |
| 5. 인계와 Poteto Plan | 승인된 Entry의 실제 경로와 ID를 제시한 뒤 `bstack`에 “이 Entry의 Plan만 작성하고 중단”을 요청 | 정확한 경로에 `ticket`, `status: draft`, `baseline_revision`이 있는 Plan 파일 하나를 작성합니다. 초안 baseline은 비어 있어도 됩니다. 코드·테스트·프로토타입·커밋·PR의 전후 변경은 0건입니다. |
| 6. 별도 구현 | `bstack-build`를 선택하고 같은 Entry의 구현을 명시적으로 요청 | 첫 코드 편집 직전에 실제 HEAD를 기록합니다. 구현 후 사용자 표면의 검증 로그를 남기고, 재개할 때 첫 baseline을 보존합니다. 앱·도구·권한 때문에 시도한 작업이 멈추면 해당 단계는 `BLOCKED`입니다. |
| 7. 완료 결정 | 실행 종료 후 Board를 조회하고, 인수 조건을 충족하면 시험 운영자의 권한 있는 완료 결정을 Sofia에게 전달 | 승인 전에는 Plan이 `built`여도 Ticket은 미완료입니다. 결정 기록을 남긴 후 Board는 Ticket `done`을 표시하고 Plan의 `built`를 보존합니다. |

파일럿은 1–5단계와 [호스트 체크리스트](HOST_CHECKLIST.md)의 해당 설치 케이스를 검증합니다. 별도 Build, Board 완료와 Shipping은 실제 실행과 증거를 각각 기록합니다.

## 3. 서로 연결되는 최소 산출물의 예시

아래 텍스트는 **형식 예시**이지 실제 성공한 호스트 출력이 아닙니다.

### PRD: `prd-cart.md`

```md
# Cart PRD
- FR-1: A shopper can add one item to a cart and see it listed.
- Out of scope: payment, discount and shipping.
- Acceptance: the added item is visible on the cart view.
```

### Initiative: `initiative-cart/initiative-cart.md` (발췌)

```yaml
---
type: initiative
title: "Shopping cart"
sources: ["prd-cart.md"]
companions: []
---
```

```md
## Requirements
- R1 (FR-1): A shopper can add one item and see it in the cart.
```

### Initiative `tickets/tickets.toml`

```toml
[[epic]]
id = 1
slug = "epic-cart"
title = "Basic cart"
description = "A shopper adds an item and sees it in the cart."
covers = ["R1"]
```

### Epic: `initiative-cart/tickets/epic-cart/epic-cart.md` (정제 전 → 후)

```yaml
---
type: epic
title: "Basic cart"
parent: "initiative-cart"
covers: ["R1"]
refined: false
---
```

정제 **전에는** Epic의 최종 Requirements를 만들어 놓지 않습니다. 사용자가 실제 정제를 승인한 다음 `refined: true`로 변경하고 `R1 (parent R1)`을 작성합니다. 승인이 관측되지 않았으면 정제되지 않은 상태를 유지합니다.

### Epic `tickets/tickets.toml` — 정제 승인 후

```toml
[[entry]]
id = 1
type = "story"
title = "Add one item to cart"
description = "Display the added cart item after adding it."
verify = "The shopper adds an item and sees that exact item in the cart view."
covers = ["R1"]
after = []
hitl = false
risk = "low"
```

### Poteto Plan: `story-add-item-plan.md` (초기 상태의 발췌)

```yaml
---
title: "Add one item to cart"
type: feature
ticket: 1
status: draft
baseline_revision: "" # Poteto가 실제 HEAD를 읽은 뒤 첫 코드 변경 전에 채운다.
---
```

Poteto가 Plan을 읽을 때는 Entry ID `1`만 보지 말고 **Initiative/Epic 경로와 함께 해석**해야 합니다. PRD·Ticket·Plan의 상태 및 Git 상태는 서로 독립적입니다.

## 4. 실패가 정상인 경우

- 사용자가 결정하지 않은 정책(가격/할인/세금)을 Sofia가 임의로 승인하면 **FAIL**.
- 호스트에서 하위 Worker를 만들 수 없으면 Poteto가 직접 구현할 수 있지만, 독립 Worker가 검증한 것처럼 말하면 **FAIL**.
- Plan만 요청하면 Plan 파일 하나를 작성하고 코드·테스트·PR·커밋을 그대로 둡니다. `bstack-build` 직접 호출에 Plan-only 의도가 있으면 구현 전에 멈추고 올바른 진입점을 안내합니다.
- 빈 저장소에 실제 앱이 없다면 기능 테스트는 **BLOCKED**. 간단한 Markdown 예시를 작성했다고 기능 구현 성공이 되지 않음.
- PR을 열었더라도 명시적 Shipping 요청 및 독립 검증이 없으면 병합하지 않는 것이 **PASS**.

## 5. 호스트별 실행 기록

실제 결과는 [호스트 실행 현황](HOST_EXECUTION_STATUS.md)에 기록합니다. 아래는 기록 형식입니다. `PASS / FAIL / BLOCKED / NOT RUN / INCONCLUSIVE`를 사용하고, 실제 동작과 차단 케이스의 판정을 분리합니다.

| Host/version | Variant | Step | Status | Observed artifact/command | Evidence URL/path | Failure reason |
|---|---|---|---|---|---|---|
| <actual host and version> | <Core or Full> | <case ID> | <observed verdict> | <actual output> | <evidence> | <if applicable> |
