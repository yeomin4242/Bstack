# Sofia → Poteto 실사용 인수 시나리오 (수동 검증 전용)

이 문서는 **실제 호스트 실행을 위한 지침과 성공 기준**입니다. 테스트 실행 프로그램도, 실행 완료 기록도 아닙니다. 아래 쇼핑몰 예시는 **임의의 테스트 자료**이며 실제 사용자 제품의 결정·승인을 대신하지 않습니다.

## 1. 시험 조건과 범위

- 테스트용 빈 Git 저장소(실제 프로젝트와 분리), Core 30 또는 Full 38 하나, 호스트의 파일 열람·편집 기능.
- 테스트 작업: “쇼핑몰 장바구니에서 상품 한 개를 추가하고 사용자가 그 상품을 볼 수 있게 한다.” 별도 결제·쿠폰·배송은 범위 밖.
- 실제로 그 기능을 구현하려면 구동 가능한 테스트 애플리케이션이 필요합니다. 없는 경우 **구현·표면 검증은 BLOCKED**로 기록하고 계획까지만 평가합니다.
- PR 생성·병합 및 사람의 승인·검토는 **옵션**입니다. 요청/권한/도구가 없으면 수행하지 않습니다.

## 2. 입력·승인 단계

| 순서 | 호스트에 넣을 요청/행동 | 실제 산출물·통과 기준 | 강제 중단 사례 |
|---|---|---|---|
| 1. John | `/bstack-prd` — “상품 한 개를 장바구니에 추가하고 목록에서 확인하는 기능의 PRD를 만들어 줘. 결제는 제외.” | PRD에 `FR-1`, 범위와 검증 가능한 결과가 작성됨. 직접 호출이므로 Sofia를 자동 실행하지 않음 | PRD를 사용자 승인 없이 확정 Requirement라고 주장함 |
| 2. 사용자 결정 | 작성된 PRD를 검토한 사용자가 실제로 승인 또는 수정을 지시 | 승인된 출처와 반영된 변경점을 확인 가능 | 승인하지 않았는데 `approved`로 표기 |
| 3. Sofia | `/bstack-epics` — “이 승인된 PRD로 Initiative와 Thin Epic을 작성해 줘.” | Initiative의 `R1 (FR-1)` 및 `tickets/tickets.toml`의 `[[epic]]`와 `refined: false` | Thin Epic에 최종 Story Requirements를 미리 부여하거나 거짓 승인 |
| 4. Sofia 정제 | 사용자가 Epic의 범위·기준을 실제로 확정하고 `/bstack-stories` 실행 | Epic `refined: true`와 `R1 (parent R1)`, `[[entry]]` 1개 이상. `covers`/`after` 참조 유효 | `[[story]]` 사용, ID 재번호, 의존성 루프 |
| 5. 인계 | Sofia가 실제 경로와 승인된 제약을 Poteto에 인계 | 정규화된 Entry 참조, 원본 경로, `verify`, 위험·미결 사항이 정확 | 경로 없는 전역 `R1`만 주거나 환각 경로를 인계 |
| 6. Poteto Plan | `/bstack-build` — “승인된 Entry 1개를 읽고 계획부터 작성해.” | Story Plan에 `ticket: 1`, `status: draft` 또는 근거가 있는 상태, 실제 `baseline_revision` | 관측하지 않은 HEAD를 작성하거나 `built/done`을 임의 기입 |
| 7. 실제 구현 | 도구·코드·권한이 허용되는 작은 테스트 저장소에서 이어서 구현 | 사용자 표면/API에 해당하는 관측 가능한 실제 테스트. 검증 실패를 PASS로 표현하지 않음 | 테스트 없이 성공 주장, 원래 FR-1 범위 변경 |
| 8. 종료 상태 | 구현 종료 이후 실제 증거와 승인된 액션만 기록 | 완료된 구현은 `built` 가능. `done`은 별도 승인·완료 계약 확인 후에만 | PR 생성/머지만으로 Ticket `done` 선언 |

**라우팅 역검사:** 동일한 첫 요청을 `/bstack`으로 “PRD → Epic/Story → 구현”이라 명시하면 역할이 한 단계씩 전환될 수 있습니다. 그러나 사용자 승인, 근거자료 또는 실행 권한이 빠진 단계는 멈춰야 합니다. `/bstack-prd` 직접 호출에서는 요청 내용에 후속 단계가 있어도 PRD에서 종료합니다.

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
- 사용자가 Plan만 요청했거나 별도 승인이 필요한 단계면 구현을 진행하지 않는 것이 **PASS**.
- 빈 저장소에 실제 앱이 없다면 기능 테스트는 **BLOCKED**. 간단한 Markdown 예시를 작성했다고 기능 구현 성공이 되지 않음.
- PR을 열었더라도 명시적 Shipping 요청 및 독립 검증이 없으면 병합하지 않는 것이 **PASS**.

## 5. 호스트별 실행 기록

각 호스트에서 다음 표를 채웁니다. `PASS / FAIL / BLOCKED / NOT RUN` 네 상태만 사용하고, **관측한 증거**가 없으면 PASS로 쓰지 않습니다.

| Host/version | Variant | Step | Status | Observed artifact/command | Evidence URL/path | Failure reason |
|---|---|---|---|---|---|---|
| Cursor / — | — | 1–8 | NOT RUN | — | — | 아직 실행하지 않음 |
| Claude Code / — | — | 1–8 | NOT RUN | — | — | 아직 실행하지 않음 |
| Codex / — | — | 1–8 | NOT RUN | — | — | 아직 실행하지 않음 |

**최종 승인:** 필수 1–6단계는 적어도 실제 사용할 호스트에서 입증돼야 합니다. 7–8단계는 실제 구동 가능한 테스트 저장소와 작업 권한이 있을 때만 종료까지 입증할 수 있습니다. 시험 호스트가 없으면 검증되지 않은 상태로 둡니다.
