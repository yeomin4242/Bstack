# Bstack Markdown 전용 패키지 — 최종 점검

## 범위와 결과

기존 Bstack Safe 패키지의 Agent·Skill·Playbook·Principle·Ticket Markdown을 유지하면서, 별도의 설치·검증 실행 프로그램과 상태 관리 파일을 모두 제거했습니다. 호스트 자체의 Plugin/Skill 로딩 기능을 사용합니다.

| 항목 | Core 18 | Full 24 |
|---|---:|---:|
| Skill 진입점 | 18 | 24 |
| Agent 역할 정의 | 7 | 7 |
| Poteto Playbook | 23 | 23 |
| Engineering Principle | 24 | 24 |
| BMAD Workflow | 17 | 17 |
| 공통 Core 지침 | 16 | 16 |
| 자체 실행 스크립트·훅·서버 | 0 | 0 |

## 점검한 계약

1. 각 Skill의 메타데이터 이름·설명과 디렉터리명이 일치합니다.
2. 설치 패키지에 포함된 상대 참조가 존재합니다. Agent·Skill·Playbook·Workflow 파일은 함께 배포됩니다.
3. Grok Build/Claude Code/Antigravity/Codex 선언에는 Poteto·Matt을 포함한 **일곱 역할 전체**를 하위 Agent로 등록합니다. `bstack-build`는 현재 세션에서 Poteto 모드를 실행하고 범위가 정해진 구현을 `bstack-poteto`에 위임합니다.
4. 명시적 Skill 호출은 자동 라우팅을 다시 거치지 않습니다. 다단계 작업은 사용자 요청에 포함된 단계만 이어갑니다.
5. Investigation은 읽기 전용, Multi-phase Plan은 계획만 작성, Babysit은 병합 권한 없음, Shipping은 독립 검증과 권한을 확인합니다.
6. Sofia는 Ticket Requirements/Constraints를 소유하고 Poteto는 구현 결정을 소유합니다. 제품 정책 변경은 조용히 전파되지 않습니다.
7. 기본 패키지에는 선택형 고급 Skill이 없습니다. Full 패키지로 교체할 때만 고급 6개(`party`, `interrogate`, `arena`, `swarm`, `formal`, `eval`)가 노출됩니다.
8. 프로젝트 내 사용자 파일을 바꾸는 설치기·Wrapper·Manifest·자동 검증 코드를 패키지에 포함하지 않았습니다.

## 원본 참고에 대한 판단

BMAD V7은 실제 도구를 동반한 Ticket 관리 기능도 제공하지만, Bstack은 해당 역할·절차를 Markdown 지침으로 재작성한 **경량 적응판**입니다. pstack의 Cursor 전용 병렬 실행 도구도 호스트에 없으면 실행했다고 주장하지 않습니다. **원본과 실행 동등하다는 보장은 아닙니다.**

## 실행 검수

실제 호스트·변형별 결과와 확인이 남은 범위는 [호스트 실행 현황](HOST_EXECUTION_STATUS.md)에 기록합니다. [호스트 체크리스트](HOST_CHECKLIST.md)의 필수 케이스를 기준으로 파일럿과 배포를 판정합니다.

## 배포 주의

두 ZIP은 모두 같은 `bstack` 플러그인입니다. **Core와 Full을 동시에 설치하지 말고 하나만 선택**하세요. 예전 사용자 프로젝트에 설치한 Bstack Wrapper가 있다면 어떤 파일이 Bstack 소유인지 확인한 뒤 수동으로 정리하고, 호스트가 지원하는 플러그인 로더로 새 패키지를 등록합니다.

## 0.0.1 계약 정리

- Plan-only는 Plan 파일만 작성하고 종료하며, 실제 구현은 별도 Build 호출로 시작합니다.
- 신규 Entry는 정제된 Epic 아래에 두고, 기존 Initiative 직속 Entry의 경로와 ID를 보존합니다.
- 트래커가 없으면 소유 Ticket의 승인 기록을 읽어 완료를 판정합니다.
- Shipping의 실제 병합과 병합 차단은 별도로 검증합니다.
