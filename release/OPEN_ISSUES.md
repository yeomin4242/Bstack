# Bstack 0.0.1 남은 실사용 검증

| 항목 | 상태 | 필요한 증거 |
|---|---|---|
| Cursor Core/Full | NOT RUN | CLI가 생성한 프로젝트 경로를 Cursor에서 실제로 로드하고 Skill 수 및 H26–H29 확인 |
| Claude Code Core/Full | 일부 확인 | 프로젝트 설치 후 Skill 30/38개와 Agent 5개 로드를 확인했습니다. 모델 호출은 시간 제한을 넘겼으며 H26–H29가 남았습니다. |
| Gemini CLI 모델 응답 | BLOCKED | CLI의 Skill 검색, 로컬 활성화, 하위 Agent 정의 로드는 확인했습니다. 인증 오류로 모델이 Skill을 호출하는 흐름을 확인하지 못했습니다. |
| Codex GitHub·Linear 연동 | NOT RUN | 해당 서비스에서 동일한 Board·Shipping 경계와 권한 확인. 로컬 Gitea의 T07·T10과 H9·H21·H30은 PASS |
| Gitea의 정확한 base 고정 | BLOCKED | 정확한 base가 승인 조건인 요청은 쓰기 시점 조건을 지원하는 Forge 작업이 필요합니다. S06에서는 미병합과 제출 0건을 검증했습니다. |
| Codex 데스크톱 UI | BLOCKED | 도구가 데스크톱 UI 자동 접근을 제한했습니다. 앱 내장 CLI의 같은 버전 갱신과 Skill 호출은 PASS |
| Core 고급 Skill 제한 및 Full 능력 검증 | NOT RUN | Core의 H14·H22, Full의 지원 기능별 실제 실행과 H15. 파일럿에서는 Skill 목록 확인까지 완료 |
| Bstack PR 생성·Babysit·Worker | NOT RUN | 각 Skill을 명시적 권한이 있는 시험 환경에서 호출하고 실제 결과 확인 |
| 공개 Marketplace | 범위 밖 | 이번 검증의 설치 경로는 로컬 Marketplace |

호스트별 필수 증거와 현재 판정은 [검증 보고서](FINAL_VALIDATION.md)에 있습니다.
