# Bstack 실제 호스트 실행 현황 — 0.2.2

**이 패키지 작성 환경에는 Cursor·Claude Code·Codex 실행 파일 및 사용자가 제공한 테스트 프로젝트가 없습니다.** 아래 결과는 테스트 예정 목록이지 실행 성공 보고가 아닙니다.

| 대상 | 정적 확인 | 실제 호스트 상태 | 남은 증거 |
|---|---|---|---|
| Cursor 플러그인 | Manifest와 Skill/Agent 파일 존재 | **NOT RUN** | 실제 Customize Skill 30/38개, 하위 BMAD Agent 5개, Poteto Skill 실행 |
| Claude Code 플러그인 | Manifest와 Skill/Agent 파일 존재 | **NOT RUN** | `claude plugin validate`, `--plugin-dir`, 이름공간 호출 화면/출력 |
| Codex 플러그인 | 호환 Manifest 및 Skill 파일 존재 | **NOT RUN** | 로컬 Marketplace에서 설치·Skill 발견·지침 로드 |
| Sofia → Poteto Ticket 작업 | 형식 예시와 역할·인계 절차 문서화 | **NOT RUN** | 실제 PRD, 승인, Epic/Story, Plan 파일과 실행 로그 |
| Worker 위임 및 독립 검증 | 안전한 실패/차단 규칙 문서화 | **NOT RUN** | 실제 위임 흔적, 독립 평가자와 matching-surface 근거 |
| PR Shipping | SHA·Base·CI·승인 검증 조건 문서화 | **NOT RUN** | 실제 PR URL, 현재 상태, 검증 결과, 병합 권한 |

## 증거 기록 규칙

1. `NOT RUN`: 해당 환경·작업을 수행하지 않음. 정적 Markdown 검사가 PASS여도 유지.
2. `BLOCKED`: 실제 호스트에서 시도했으나 필수 도구/권한/전제조건 부족. 구체적인 원인을 기록.
3. `FAIL`: 실제 수행했지만 완료 조건을 위반한 경우. 수정·재검증 필요.
4. `PASS`: 호스트 버전, 입력, 실제 관측한 산출물, 증거 링크 또는 재현 가능한 출력이 모두 있을 때만 기록.
5. 공개 Marketplace 제출은 **현재 릴리스 범위 밖**이며 검증 상태가 PASS로 바뀌지 않아도 자동 배포하지 않습니다.

기록 도구나 서비스는 요구하지 않습니다. 검증자가 이 Markdown 표를 직접 갱신할 수 있습니다. 상세 테스트 절차는 [HOST_CHECKLIST.md](HOST_CHECKLIST.md), [E2E_TICKET_ACCEPTANCE.md](E2E_TICKET_ACCEPTANCE.md), 설치 방식은 [DISTRIBUTION.md](DISTRIBUTION.md)를 따릅니다.
