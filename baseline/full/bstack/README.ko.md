# Bstack — Skill/Plugin (Markdown 중심)

**BMAD V7의 다섯 전문가 역할(Mary·John·Sally·Winston·Sofia)과 pstack `/poteto-mode`를 담당하는 Poteto Dev Agent 역할**을 결합한 독립적인 지침형 플러그인입니다.

- **자체 설치기·검증 프로그램·실행 서버·DB·자동 훅 없음.** 호스트가 제공하는 플러그인/Skill/Agent 기능만 사용합니다.
- **Agent 역할 6개** (`agents/`), **Poteto 플레이북 23개**, **Engineering 원칙 24개**, **BMAD Ticket 절차 5개**, **Core 공통 지침 8개**.
- 두 배포 변형 중 하나만 사용: **Core 30 Skill** 또는 **Full 38 Skill** (고급 8개 포함). 두 변형을 동시에 설치하지 않습니다.

## 설치 — 호스트 자체 플러그인 기능 사용

압축을 해제한 뒤 `bstack/` 디렉터리 **전체**를 하나의 플러그인으로 등록합니다. `SKILL.md` 하나만 떼어서 옮기면 공통 참조 경로가 깨질 수 있습니다.

| 호스트 | 패키지에 포함된 형식 | 개발 단계에서 확인할 것 |
|---|---|---|
| Cursor | `.cursor-plugin/plugin.json` | 로컬 플러그인 디렉터리에 `bstack/`를 넣고 Reload 후 Customize에서 Skill 확인 |
| Claude Code | `.claude-plugin/plugin.json` | `claude --plugin-dir ./bstack`, `claude plugin validate ./bstack`; 명령은 `/bstack:bstack-prd` 형식 |
| Codex | `.codex-plugin/plugin.json` | 호스트 플러그인 관리 기능으로 디렉터리 전체 등록 후 Skill 확인 |

호스트별 절차는 `adapters/<host>/README.md`에 정리했습니다. **실제 IDE/CLI 실행 검증은 아직 하지 않았습니다.** 이를 위한 수동 체크리스트는 `HOST_CHECKLIST.md`입니다.

## 역할과 실행

- **Mary**: 조사·아이디어 정리·Brief. **John**: PRD·제품 요구사항. **Sally**: UX. **Winston**: 공유 시스템 아키텍처. **Sofia**: Initiative·Thin/Refined Epic·Story·Ticket 상태.
- **Poteto**: 유일한 Dev Agent. 코드를 조사·구현·검증하고, 필요 시 호스트의 임시 Worker를 위임합니다. `agents/poteto.md`는 역할 정의이지만, Cursor·Claude Code에서 네이티브 자식 Agent로 자동 등록하지 않습니다. Engineering Skill을 통해 최상위 실행에서 활성화합니다.
- `bstack` Entry Skill은 명시적 단일 Skill 요청을 다시 분류하지 않습니다. 여러 단계를 함께 요청했을 때만 단계별 산출물과 결정사항을 전달합니다.
- `Investigation`: 조사 보고 후 종료. `Multi-phase Plan`: 계획만 작성하고 종료. PR 작성·Babysit·Shipping·Ticket 완료는 서로 다른 작업입니다.

## BMAD/pstack과의 관계

원본 실행 도구를 복사한 것이 아니라, **원본 프로젝트의 의사결정·문서·플레이북 절차를 Markdown 지침으로 재구성한 것**입니다. 원본 BMAD의 프로그램 방식 Ticket 관리나 pstack의 Cursor 고유 기능과 **완전한 동등성은 주장하지 않습니다.** 출처/버전은 `THIRD_PARTY_NOTICES.md`에서 확인할 수 있습니다.

설계 흐름은 `FINAL_WORKFLOW.md`, Skill 목록은 `CATALOG.md`, 마지막 점검은 `FINAL_REVIEW.md`를 보세요.

## Ticket·호출·배포 규칙 보강

- [Ticket Tree 예시](templates/ticket-tree-examples.md): Initiative `[[epic]]`, Epic `[[entry]]`의 형식과 `covers`/`after` 의미를 구분합니다.
- [Epic 템플릿](templates/epic.md): Thin Epic은 `refined: false`로 시작하며 Sofia가 정제한 후 Story로 나눕니다.
- [Story Plan](templates/story-plan.md): `ticket`, `status`, `baseline_revision`을 Frontmatter로 기록합니다. `built`는 `done`이 아닙니다.
- [결정 기록 예시](templates/memlog-example.md): 추가 실행 도구가 아닌 Markdown 안내이며 원본 BMAD의 모든 자동 관리 기능과 동일하다고 주장하지 않습니다.
- **명시적 개별 Skill은 자신의 단계에서 종료**합니다. 여러 단계의 연속 처리는 `/bstack`에 명시적으로 요청한 경우에만 수행하며, 각 단계의 이전 Persona·권한을 종료한 뒤 다음 Agent에게 인계합니다.
- Core와 Full의 차이는 [공개 Skill 진입점](engineering/references/optional-advanced.md)입니다. Core에 내부 플레이북 문서가 있다고 해서 Arena나 Eval을 실행했다고 말하지 않습니다.
- Shipping은 현재 PR·Base·Head·CI와 독립 검증 근거를 대조합니다. Rebase 후 이전 검증을 무조건 재사용하지 않습니다.

## 0.2.2 — 남은 실사용 검증의 처리

**배포 방식은 우선 로컬 플러그인으로 확정**했습니다. Cursor·Claude Code·Codex의 호스트별 등록 절차는 [DISTRIBUTION.md](DISTRIBUTION.md)에 정리했고, 공개 Marketplace 심사는 실제 호스트 검증 이후로 분리했습니다. 별도 설치기나 실행 프로그램은 없습니다.

[Sofia → Poteto 인수 시나리오](E2E_TICKET_ACCEPTANCE.md)에는 PRD, 실제 승인, Initiative/Thin Epic, `[[entry]]`, Poteto Plan, 기능 증거와 부정 테스트가 순서대로 기록돼 있습니다. [호스트 체크리스트](HOST_CHECKLIST.md)에 H23–H30도 추가했습니다.

**실제 호스트 실행은 아직 수행하지 않았습니다.** [실행 상태표](HOST_EXECUTION_STATUS.md)의 Cursor·Claude Code·Codex는 모두 `NOT RUN`이며, Markdown 예제 작성과 정적 검사가 이를 PASS로 바꾸지는 않습니다.
