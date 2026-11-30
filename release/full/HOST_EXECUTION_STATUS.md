# Bstack 0.0.1 실제 호스트 실행 현황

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
