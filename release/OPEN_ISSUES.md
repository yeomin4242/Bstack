# Bstack 0.1.0 남은 실사용(라이브 호스트) 검증

자동 패키지·CLI·링크·업그레이드·worktree/poly-repo·`.bstack/custom/`·`evals/` 검증은 모두 통과했습니다([VALIDATION_0.1.0.md](VALIDATION_0.1.0.md)). 아래 항목은 실제 모델·외부 Forge 세션에서 추가로 확인하면 좋은 라이브 실행 항목입니다.

| 항목 | 상태 | 필요한 증거 |
|---|---|---|
| Codex Core 18 / Full 24 라이브 재검증 | NOT RUN (`0.1.0`) | `0.1.0` 슬림 스킬(18/24개, Agent 7개) 로드 후 `bstack-reframe`, `bstack-explore`, `bstack-build` (`*-result.md` / `NOT VERIFIED`), `bstack-party` 7인 로스터(Poteto 읽기 전용 포함) 실제 모델 호출 확인 |
| Cursor / Grok Build Core 18 / Full 24 | NOT RUN | CLI가 설치한 프로젝트 경로를 Cursor에서 로드해 18/24 스킬 및 H26–H29 확인 |
| Claude Code Core 18 / Full 24 | 일부 확인 | CLI 설치 및 `.claude/skills`/`agents` 구조는 자동 검증 통과; 실제 모델 호출 기반 H26–H29 및 `bstack-party` 서브에이전트 호출 확인 남음 |
| Gemini CLI 모델 응답 | BLOCKED (이전 확인) | CLI 설치 및 에이전트 정의는 자동 검증 통과; 인증된 환경에서 실제 모델의 Skill 호출 흐름 확인 남음 |
| Antigravity `0.1.0` 7인 Party 라이브 확인 | NOT RUN (`0.1.0`) | `0.0.4`에서 John/Winston 병렬 Party는 PASS; `0.1.0`에서 Sofia·Matt·Poteto(읽기 전용) 주제별 자동 참여 라이브 확인 |
| GitHub · Linear 라이브 연동 | NOT RUN | 실제 GitHub/Linear 환경에서 Board·Shipping 경계와 권한 게이트 확인 (로컬 Gitea T07·T10, H9·H21·H30은 `0.0.1`에서 PASS) |
| `evals/` 라이브 모델 실행 | NOT RUN | `evals/trigger-matrix.json`(38쿼리) 및 `evals/invariants/cases.json`(8케이스) 정합성 검사는 PASS; 실제 LLM 대상 트리거 정확도 벤치마크는 선택 실행 |
| 공개 Marketplace 등록 | 범위 밖 | 현재 배포 경로는 npm(`bstack-cli`), GitHub Release ZIP, 로컬 설치 |

상세 자동 검증 기록은 [VALIDATION_0.1.0.md](VALIDATION_0.1.0.md), 초기 파일럿 기록은 [FINAL_VALIDATION.md](FINAL_VALIDATION.md), 호스트 실행 현황은 [HOST_EXECUTION_STATUS.md](full/HOST_EXECUTION_STATUS.md)를 참조하세요.
