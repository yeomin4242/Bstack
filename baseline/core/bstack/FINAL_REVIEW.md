# Bstack Markdown 전용 패키지 — 최종 점검

## 범위와 결과

기존 Bstack Safe 패키지의 Agent·Skill·Playbook·Principle·Ticket Markdown을 유지하면서, 별도의 설치·검증 실행 프로그램과 상태 관리 파일을 모두 제거했습니다. 호스트 자체의 Plugin/Skill 로딩 기능을 사용합니다.

| 항목 | Core 30 | Full 38 |
|---|---:|---:|
| Skill 진입점 | 30 | 38 |
| Agent 역할 정의 | 6 | 6 |
| Poteto Playbook | 23 | 23 |
| Engineering Principle | 24 | 24 |
| BMAD Ticket Workflow | 5 | 5 |
| 공통 Core 지침 | 8 | 8 |
| 자체 실행 스크립트·훅·서버 | 0 | 0 |

## 점검한 계약

1. 각 Skill의 메타데이터 이름·설명과 디렉터리명이 일치합니다.
2. 설치 패키지에 포함된 상대 참조가 존재합니다. Agent·Skill·Playbook·Workflow 파일은 함께 배포됩니다.
3. Cursor/Claude Code용 선언에는 BMAD 역할 다섯 개만 하위 Agent로 노출합니다. **Poteto는 여섯 번째 역할이지만 최상위 Dev Owner로 Skill에서 활성화**하므로 네이티브 하위 Agent 목록에서는 제외합니다.
4. 명시적 Skill 호출은 자동 라우팅을 다시 거치지 않습니다. 다단계 작업은 사용자 요청에 포함된 단계만 이어갑니다.
5. Investigation은 읽기 전용, Multi-phase Plan은 계획만 작성, Babysit은 병합 권한 없음, Shipping은 독립 검증과 권한을 확인합니다.
6. Sofia는 Ticket Requirements/Constraints를 소유하고 Poteto는 구현 결정을 소유합니다. 제품 정책 변경은 조용히 전파되지 않습니다.
7. 기본 패키지에는 선택형 고급 Skill이 없습니다. Full 패키지로 교체할 때만 고급 8개가 노출됩니다.
8. 프로젝트 내 사용자 파일을 바꾸는 설치기·Wrapper·Manifest·자동 검증 코드를 패키지에 포함하지 않았습니다.

## 원본 참고에 대한 판단

BMAD V7은 실제 도구를 동반한 Ticket 관리 기능도 제공하지만, Bstack은 해당 역할·절차를 Markdown 지침으로 재작성한 **경량 적응판**입니다. pstack의 Cursor 전용 병렬 실행 도구도 호스트에 없으면 실행했다고 주장하지 않습니다. **원본과 실행 동등하다는 보장은 아닙니다.**

## 아직 수행하지 않은 검사

실제 Cursor·Claude Code·Codex 설치/모델 실행과 Worker 위임, API/UI 검증, 실제 GitHub PR 처리는 이 환경에서 시험하지 않았습니다. `HOST_CHECKLIST.md`의 실사용 시나리오를 해당 호스트에서 확인해야 합니다. 로컬 ZIP의 파일 구성·메타데이터·참조 경로 검사는 통과했습니다.

## 배포 주의

두 ZIP은 모두 같은 `bstack` 플러그인입니다. **Core와 Full을 동시에 설치하지 말고 하나만 선택**하세요. 예전 사용자 프로젝트에 설치한 Bstack Wrapper가 있다면 어떤 파일이 Bstack 소유인지 확인한 뒤 수동으로 정리하고, 호스트가 지원하는 플러그인 로더로 새 패키지를 등록합니다.

## 0.2.1 문서 보강

- BMAD V7의 `[[epic]]`·`[[entry]]`, Thin Epic Frontmatter, Story Plan Frontmatter 및 `.memlog.md` 설명을 명확히 했습니다. 예시는 Bstack에서 작성한 참고 자료이며 원본의 자동 관리 도구를 대체하지 않습니다.
- 개별 지정 Skill은 해당 단계에서 종료하고, `/bstack`만 명시적으로 요청한 다단계 작업을 인계하도록 통일했습니다. Agent 역할 전환 시 이전 단계의 판단 권한과 Persona를 종료합니다.
- Core 30과 Full 38의 차이를 **공개 Skill 노출**로 규정했습니다. 내부 플레이북이 있다고 고급 명령 실행으로 표현하지 않습니다.
- Shipping 문서에 Rebase·Restack·Patch 동등성·현재 CI 및 실제 동작 재검증 조건을 보강했습니다.
- 상대 참조 경로 표현을 일관되게 수정했습니다. 실행 호스트의 모델 동작은 여전히 미검증입니다.

## 0.2.2 — 잔여 과제 반영 및 실제 테스트 경계

- **배포 방식을 로컬 호스트 플러그인으로 고정**하고, 향후 공개 Marketplace는 별도 승인/심사 단계로 뒀습니다. [DISTRIBUTION.md](DISTRIBUTION.md).
- Cursor·Claude Code·Codex의 로컬 실행 절차를 각각 현재 공식 문서와 맞춰 정리했습니다. 특히 Codex는 로컬 Marketplace 등록 절차를 명시했습니다.
- John → Sofia → Poteto의 **실제 승인·Ticket ID·Plan baseline·검증 증거**를 순서대로 확인할 [E2E 수동 인수 절차](E2E_TICKET_ACCEPTANCE.md)를 추가했습니다. 통과할 수 없는 경우를 포함해 PASS/FAIL/BLOCKED/NOT RUN 기준을 정했습니다.
- [HOST_CHECKLIST.md](HOST_CHECKLIST.md)에 H23–H30을 더하고, [HOST_EXECUTION_STATUS.md](HOST_EXECUTION_STATUS.md)의 모든 실제 호스트 항목을 `NOT RUN`으로 유지했습니다.
- **중요:** 이 릴리스는 문서·패키지의 정적 일관성을 점검하는 단계이며, 실제 Cursor/Claude Code/Codex 바이너리·테스트 저장소가 없는 환경에서 통합 테스트를 수행했다고 주장하지 않습니다.
- 자체 프로그램·자동화 실행 스크립트·설치기·훅·DB는 여전히 없습니다.
