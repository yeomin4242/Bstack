# Bstack 0.1.2 실사용(라이브 호스트) 검증 현황

자동 패키지·CLI·링크·업그레이드·worktree/poly-repo·`.bstack/custom/`·`evals/` 검증은 모두 통과했습니다([VALIDATION_0.1.0.md](VALIDATION_0.1.0.md)). `0.1.2`에서 Codex·Claude Code·Antigravity 라이브 모델 E2E를 완료했으며, 로컬 환경에 미설치이거나 외부 Forge 세션이 필요한 항목만 아래에 남아 있습니다.

| 항목 | 상태 | 근거 / 필요한 증거 |
|---|---|---|
| Codex Full 24 라이브 검증 | **PASS (`0.1.2`)** | `codex-cli 0.173.0`에서 `$bstack-reframe`, `$bstack-explore`, `$bstack-build` (워커 위임 + `label-result.md` + `AC2 NOT VERIFIED` + Plan 체크포인트), `$bstack-party` (읽기 전용 서브에이전트 `poteto`/`winston` + 7인 로스터 상태표 + 비교 매트릭스 + 파일 변경 0건) 실호출 통과 |
| Claude Code Full 24 라이브 검증 | **PASS (`0.1.2`)** | Claude Code `2.1.358`에서 `/bstack-reframe`, `/bstack-explore`, `/bstack-build` (`bstack-poteto` 위임 + `label-result.md` + `AC2 NOT VERIFIED` + Plan 갱신), `/bstack-party` (`john`/`poteto` 읽기 전용 서브에이전트 + 비교 매트릭스) 실호출 통과; 검증 중 발견된 `agents/poteto.md` 구버전 `skills/poteto-mode/SKILL.md` 경로 누수 수정 및 `verify_release.py` 회귀 차단 규칙 추가 |
| Antigravity 7인 Party 라이브 확인 | **PASS (`0.1.2`)** | `bstack-product-owner`(Sofia)·`bstack-matt`(Matt)·`bstack-poteto`(Poteto, 읽기 전용 `Writable: none`) 병렬 서브에이전트 실호출로 역할별 입장(`Support`/`Concern`/`Reject`)·선호안·리스크 수집 및 파일 변경 0건 통과 |
| Grok Build Core 18 / Full 24 | NOT RUN (로컬 미설치) | CLI가 설치한 프로젝트 경로를 Grok Build에서 로드해 18/24 스킬 및 H26–H29 확인 |
| GitHub · Linear 라이브 연동 | NOT RUN | 실제 GitHub/Linear 환경에서 Board·Shipping 경계와 권한 게이트 확인 (로컬 Gitea T07·T10, H9·H21·H30은 `0.0.1`에서 PASS) |
| `evals/` 라이브 모델 실행 | NOT RUN | `evals/trigger-matrix.json`(38쿼리) 및 `evals/invariants/cases.json`(8케이스) 정합성 검사는 PASS; 실제 LLM 대상 트리거 정확도 벤치마크는 선택 실행 |
| 공개 Marketplace 등록 | 범위 밖 | 현재 배포 경로는 npm(`bstack-cli`), GitHub Release ZIP, 로컬 설치 |

상세 자동 검증 기록은 [VALIDATION_0.1.0.md](VALIDATION_0.1.0.md), 초기 파일럿 기록은 [FINAL_VALIDATION.md](FINAL_VALIDATION.md), 호스트 실행 현황은 [HOST_EXECUTION_STATUS.md](full/HOST_EXECUTION_STATUS.md)를 참조하세요.
