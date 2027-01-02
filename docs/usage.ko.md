# Bstack 사용 가이드

[English](usage.md)

## 전체 흐름 (24개 스킬)

모든 스킬은 해당 단계만 단독 호출하거나 `/bstack`을 통해 연결할 수 있습니다. Core는 18개, Full은 `(Full)` 표시된 6개를 포함해 24개입니다.

```mermaid
flowchart TB
    ENTRY["bstack (라우터 · setup · context · customize · Plan-only)"]

    subgraph S1["1. 탐색 · 문제 정의"]
        REFRAME["bstack-reframe"]
        BRAIN["bstack-brainstorm"]
        RES["bstack-research"]
        BRIEF["bstack-brief"]
    end

    subgraph S2["2. 명세 · 의사결정"]
        PRD["bstack-prd"]
        UX["bstack-ux"]
        ARCH["bstack-architecture"]
        GRILL["bstack-grill"]
        PARTY["bstack-party (Full)"]
    end

    subgraph S3["3. 티켓 · 코드 설계"]
        TICKETS["bstack-tickets"]
        EXPLORE["bstack-explore"]
        DESIGN["bstack-code-design"]
    end

    subgraph S4["4. 구현 · 검증"]
        BUILD["bstack-build"]
        VERIFY["bstack-verify"]
        ARENA["bstack-arena (Full)"]
        SWARM["bstack-swarm (Full)"]
        FORMAL["bstack-formal (Full)"]
    end

    subgraph S5["5. 리뷰 · 배포 · 경화"]
        REVIEW["bstack-code-review"]
        INTERROGATE["bstack-interrogate (Full)"]
        BABY["bstack-babysit"]
        SHIP["bstack-ship"]
        CORRECT["bstack-correct"]
        EVAL["bstack-eval (Full)"]
    end

    ENTRY --> S1 --> S2 --> S3 --> S4 --> S5
    ENTRY -->|"빠른 경로 (명확한 소규모 수정)"| BUILD
```

## Greenfield

새 제품, 새 모듈, 또는 여러 스토리에 걸친 신규 기능을 처음부터 설계·구현할 때 사용합니다.

```mermaid
flowchart TD
    IDEA(["신규 아이디어"]) --> DISC["bstack-reframe · bstack-brainstorm · bstack-research"]
    DISC --> BRIEF["bstack-brief"]
    BRIEF --> SPEC["bstack-prd · bstack-ux · bstack-architecture"]
    SPEC --> TKT["bstack-tickets (Epic · Story 분할)"]
    TKT --> PLAN["/bstack (Plan-only)"]
    PLAN -->|"새 세션"| BUILD["bstack-build → bstack-verify"]
    BUILD --> SHIP["bstack-code-review → bstack-babysit → bstack-ship"]
```

- 이미 요구사항이 정리돼 있다면 `bstack-brief` 등 앞 단계는 건너뛰고 필요한 지점부터 시작하세요.
- 제품·아키텍처 선택지가 갈릴 때는 스펙이나 티켓을 확정하기 전에 `bstack-party`(Full)로 비교할 수 있습니다.

## Brownfield

기존 코드베이스 전체를 미리 문서화하지 않고 수정·버그 픽스·리팩터링을 진행할 때 사용합니다.

```mermaid
flowchart TD
    REQ(["기존 코드베이스 작업"]) --> CTX["/bstack context (AGENTS.md) · bstack-explore"]
    CTX --> FOG{"방향이 모호한가?"}
    FOG -->|"예"| GRILL["bstack-reframe? → bstack-grill (또는 Wayfinder)"]
    GRILL --> PLAN["bstack-code-design? → /bstack (Plan-only)"]
    FOG -->|"아니오 (명확한 버그·수정)"| BUILD["bstack-build"]
    PLAN -->|"새 세션"| BUILD
    BUILD --> SHIP["bstack-verify → bstack-code-review → bstack-ship"]
    SHIP -->|"반복 실수 발생"| HARDEN["bstack-correct"]
```

- `bstack-explore`(`how`, `why`, `impact`, `walkthrough`)로 기존 코드를 읽기 전용으로 파악합니다.
- `bstack-grill`로 단일 세션 트레이드오프(`decision-brief`)나 멀티세션 대형 개편(Wayfinder `map.md`)을 확정합니다.
- 같은 레포 함정을 두 번 밟으면 `bstack-correct`로 타입·린트·CI 가드레일에 고정하세요.

## 상세 워크플로 흐름도

- [기획·계획](workflows/planning.ko.md) · [구현·검증](workflows/build.ko.md) · [PR 처리](workflows/pull-request.ko.md) · [티켓 완료](workflows/ticket-completion.ko.md)

## 프롬프트 레시피

**Brownfield 기능 추가**
```text
1. 코드 건드리지 말고 bstack-grill로 인증 코드를 확인한 뒤 SSO 트레이드오프를 질문으로 확정해줘.
2. 방금 정리한 내용을 바탕으로 bstack에서 구현 Plan만 저장하고 멈춰줘.
3. (새 세션) bstack-build로 <plan.md>를 구현해줘.
```

**버그 수정 / 블랙박스 테스트만 추가**
```text
bstack-build로 GET /orders 페이지네이션 버그를 고치고 실제 엔드포인트에서 검증해줘.
bstack-build를 TEST-only 모드로 실행해서 결제 흐름 통합 테스트를 추가해줘.
```

**리뷰 · 병합 · 후보안 비교(Full) · 가드레일**
```text
bstack-code-review(medium effort)로 main 대비 변경분을 리뷰해줘.
bstack-ship으로 최신 CI를 확인한 뒤 PR #42를 병합해줘.
bstack-party로 Option A(인프로세스 큐) vs Option B(Redis Streams)를 비교해줘.
bstack-correct로 클라이언트에서 server-only import를 막는 린트/타입 규칙을 추가해줘.
```

## 스킬과 역할

| 목적 | 스킬 | 역할 |
| --- | --- | --- |
| 라우터 · Plan-only · 설정 · `AGENTS.md` · 커스터마이즈 | `bstack` (`setup`, `context`, `customize`) | Router |
| 용어 재정의 · 브레인스토밍/Forge · 근거 조사 · Brief | `bstack-reframe`, `bstack-brainstorm`, `bstack-research`, `bstack-brief` | Mary |
| PRD · UX 명세 · 시스템 아키텍처 | `bstack-prd`, `bstack-ux`, `bstack-architecture` | John · Sally · Winston |
| Brownfield 그릴링 · Wayfinder | `bstack-grill` | Matt |
| Epic/Story 분할 · 보드 · 재계획 · 회고 | `bstack-tickets` | Sofia |
| 코드 탐색 · 코드 설계 · 구현 · PR · 가드레일 | `bstack-explore`, `bstack-code-design`, `bstack-build`, `bstack-babysit`, `bstack-ship`, `bstack-correct` | Poteto |
| 코드·문서 리뷰 및 실제 표면 검증 | `bstack-code-review`, `bstack-verify` | Specialist |
| 고급 (Full 전용) | `bstack-party`, `bstack-interrogate`, `bstack-arena`, `bstack-swarm`, `bstack-formal`, `bstack-eval` | Multi-role |

[Core 목록](../release/core/CATALOG.md) · [Full 목록](../release/full/CATALOG.md) · [설치 가이드](installation.ko.md)

## 팁 & FAQ

- **Poteto 모드 (`bstack-build`):** `bstack-poteto`에 범위를 위임하고 실제 동작을 검증한 뒤 `*-result.md`에 기록합니다(미실행은 `NOT VERIFIED`, 도구·권한 부족은 `BLOCKED`). [도구별 호출법](installation.ko.md#poteto-모드와-구현-위임)
- **원칙 이름으로 중간 조향:** `subtract before you add`, `fix root causes`, `prove it works`, `test behavior not implementation`.
- **커스터마이징 & Worktree:** 팀·개인 규칙은 `.bstack/custom/`(`/bstack customize`), 도메인 용어는 `GLOSSARY.md`에 둡니다. Linked Git worktree는 `.bstack/config.json`을 자동 상속합니다.
- **산출물 경로:** 기본 `_bstack-output/`. 변경은 `npx bstack-cli config --output-folder docs`. [상세 안내](installation.ko.md#산출물-경로-설정)
- **스킬이 안 보일 때:** 신뢰한 프로젝트에서 새 세션을 여세요(Antigravity: `/skills reload`, 점검: `npx bstack-cli status`).
