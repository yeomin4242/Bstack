# Bstack 변경 기록

## 0.1.2

- **지원 플랫폼 정리 (Gemini CLI 제거 · Cursor → Grok Build 통일)**:
  - 지원 플랫폼을 4개(`codex`, `claude-code`, `grok-build`, `agy`)로 정리하고 `gemini` 플랫폼을 제거했습니다.
  - 기존 `.bstack/install.json`에 `cursor`·`antigravity`·`gemini`가 기록된 프로젝트에서도 `install --yes`·`status`·`uninstall`이 깨지지 않도록 `cursor → grok-build`, `antigravity`/`gemini → agy` 자동 마이그레이션과 대소문자 무시 `--tools` 파싱, 구 `.gemini/` 관리 파일 자동 정리를 추가하고 `verify_release.py` 회귀 테스트를 반영했습니다.
- **라이브 호스트 E2E 검증 완료 및 `agents/poteto.md` 버그 수정**:
  - Codex CLI(`0.173.0`), Claude Code(`2.1.358`), Antigravity 7인 Party(Sofia·Matt·Poteto 읽기 전용) 실호출 E2E를 완료하고 결과를 [HOST_EXECUTION_STATUS.md](full/HOST_EXECUTION_STATUS.md)와 [OPEN_ISSUES.md](OPEN_ISSUES.md)에 기록했습니다.
  - Claude Code `/bstack-party` 라이브 실행 중 발견된 `agents/poteto.md`의 구버전 `skills/poteto-mode/SKILL.md` 경로 누수를 `engineering/poteto-mode.md`로 수정하고, `verify_release.py`에 회귀 차단 규칙을 추가했습니다.
- **`release/` 정합성 정리 및 바이너리 아카이브 Git 추적 중단**:
  - `release/{core,full}/` 내부의 잔존 `0.1.0`·`v7.3` 표기 및 `README.ko.md`를 정리하고 `baseline/{core,full}/bstack/`을 현행 `release/`와 완전 동기화했습니다.
  - `release/*.zip`·`release/*.tgz`를 `.gitignore`에 추가하고 기존 커밋 바이너리를 Git 추적에서 제외해 배포 아카이브는 [GitHub Releases](https://github.com/yeomin4242/Bstack/releases)와 npm으로만 제공하도록 정리했습니다.
  - `package.json`에 `verify` 및 `pack:release` 스크립트를 추가했습니다. [체크섬](CHECKSUMS_0.1.2.txt) · [GitHub Release](https://github.com/yeomin4242/Bstack/releases/tag/0.1.2)

## 0.1.1

- **README 및 실행 흐름 히어로 이미지 전면 개편**:
  - 기존 `docs/installation.gif`를 제거하고, `bstack` 단일 진입 명령어에서 4단계(`Plan & Grill → Ticket & Slice → Build & Verify → Review & Ship`)로 연결되는 모던 다크모드 실행 흐름 이미지(`docs/workflow-overview.png`)를 도입했습니다.
  - `README.md`·`README.ko.md`를 간결하게 재구성해 `BMAD-METHOD`·`pstack`·`mattpocock/skills` 기반 `instruction-only` 성격과 `bstack` 한 명령어 진입을 명확히 강조하고, `Core(18)`·`Full(24)`에 카탈로그 바로가기 링크를 연결했습니다.
- **사용 가이드 및 설치 가이드 개편·영/한 분리**:
  - `docs/usage.md`·`docs/usage.ko.md` 최상단에 **24개 스킬 전체 흐름도** Mermaid를 추가하고, **Greenfield** / **Brownfield** 전용 섹션(`flowchart TD`)과 복사해 바로 쓰는 프롬프트 레시피, 스킬·역할 표를 정리했습니다.
  - 기존 한글 전용이던 `docs/installation.md`를 영문 `docs/installation.md`와 한글 `docs/installation.ko.md`로 분리하고, 구버전 스킬 수(`30/38` → `18/24`)·`.bstack/custom/`·worktree 설정 상속 내용을 최신화했습니다(`package.json` `files` 반영).
  - 문서 전반의 버전 종속 표현(`v7.3` 등)을 정리했습니다.
- **`baseline/` 영문 통일 및 버전 종속 표현 정리**:
  - `baseline/{core,full}/bstack/` 내 한글 문서를 모두 영문으로 통일하고 `README.ko.md`를 제거했습니다.
  - `0.2.1`·`0.2.2`·날짜·`BMAD V7` 등 특정 버전 종속 표현을 제거하고 `core`·`full` 공통 파일 정합성을 맞췄습니다.
- **버전 통일 (`0.1.1`)**:
  - `package.json`, `baseline/{core,full}/bstack/`, `release/{core,full}/`의 모든 `plugin.json` 및 `VERSION` 파일을 `0.1.1`로 통일했습니다.

## 0.1.0

- **Slim All-in-One 리아키텍처 (Core 31 / Full 40 → Core 18 / Full 24, 스킬 40% 감축 · 기능 손실 0%)**:
  - BMAD v7의 **진입점 / 공유 엔진 / 온디맨드 템플릿 분리** 원칙을 Bstack에 전면 적용했습니다.
  - 5개 기획 스킬에 중복 복붙되던 `bmad-facilitate` + `finalize.md` 본문을 공유 엔진 `workflows/bmad/facilitate.md` 1벌로 분리하고, `bstack-brief`·`bstack-prd`·`bstack-ux`·`bstack-architecture`는 얇은 역할/템플릿 진입점으로 정리했습니다.
  - 세분화되어 있던 스킬들을 역할·모드 단위로 통합했습니다 (`bstack`에 `setup`/`context`/`customize`, `bstack-tickets`에 Sofia `spec`/`slice`/`board`/`replan`/`retro`, `bstack-explore`에 `how`/`why`/`impact`/`walkthrough`, `bstack-grill`에 `wayfinder` 멀티세션 모드, `bstack-brainstorm`에 `forge-idea`, `bstack-research`에 `distill`/`shard`, `bstack-build`에 `TEST`-only(`qa` 흡수), `bstack-code-review`에 문서 리뷰, `bstack-correct`에 `reflect`). 구 스킬 대응표는 `UPGRADE_FROM_LEGACY.md`에 수록했습니다.
- **BMAD `v7.3.0` (`8ab4695d`) & `pstack` (`af458a9b`) 최신 업스트림 전면 반영**:
  - **`bstack-reframe` (신규 Core 스킬)**: `pstack/reframe` 기반 1턴 단발 도구 — 모호한 일상어 설명을 정확한 전문 용어(8~12개, 링크 검증), 인접 분야 패턴, 빠진 고려사항, 재작성된 문제 정의로 즉시 번역합니다.
  - **`bstack-code-review` v7.3 전면 교체**: finding quota 폐기(`No findings.` + `Checked:` 파일/의존성 회계), `low`/`medium`(기본)/`high` effort, **N+2 양방향 의존성 그래프 추적**, **2-pass 블라인드 리뷰**, **임시 Git worktree PR 체크아웃 및 증분 재검증**, 독립 `review_model` 지정(명시적 폴백)을 `workflows/bmad/code-review-protocols.md`와 함께 이식했습니다.
  - **`bstack-build` 고도화 (Poteto + Amelia v7.3 규율 결합)**: `templates/build-result.md` (`*-result.md`) 기반 AC별 검증 증거 표와 미실행 항목 **`NOT VERIFIED`** 명시, 무관 버그 스코프 격리, 버그 재현 심(seam) 검증, `TEST`-only(E2E/API, 2회 무재시도 flake 게이트 + 3-way 분류), `simplify` 모드, 내장 리뷰 effort(`none`/`low`/`medium`/`high`)를 추가했습니다.
  - **`bstack-research` v7.3 업그레이드**: `bmad-deep-recon` v7.3(코드+Git revision+로컬 문서/데이터셋+웹 멀티소스 인용)과 퇴역 `ingest`를 대체하는 `bmad-distill`을 반영했습니다.
  - **`bstack-eval` v7.3 업그레이드**: 사람 예시 채점(`PASS`/`MID`/`FAIL`) 기반 그레이더 교정, 멀티턴·fresh-session 검사, 역순 블라인드 A/B 비교를 반영했습니다.
- **CLI 업그레이드 자동 정리, Worktree/Poly-Repo 상속 & `.bstack/custom/` 오버라이드**:
  - `cli/bstack.mjs` `install`에서 퇴역 관리 스킬 제거 후 빈 스킬 디렉터리를 자동 정리(`pruneEmptyDirs`)하도록 보강해 `0.0.8 (40 skills) → 0.1.0 (24 skills)` 무중단 업데이트를 지원합니다.
  - Linked Git worktree(`gitdir`/`commondir`), poly-repo 워크스페이스 포인터(`git config bstack.workspace <path>`), 상위 워크스페이스 폴더 순으로 `.bstack/config.json` 및 `.bstack/custom/`을 자동 상속합니다.
  - 업그레이드 안전한 프로젝트 로컬 오버라이드 스택([references/customization.md](full/references/customization.md): `.bstack/custom/rules.md`, `<skill>.md`, `*.local.md`, `knowledge/*.md`, `REVIEW.md`)을 도입하고, `install`/`uninstall` 시 보존하며 `status`에서 활성 오버라이드 수를 표시합니다.
- **`deferred-work.md` 순환 루프, 병렬 Worktree·무인 `auto` 복구 계약 & 개발용 `evals/` 스위트**:
  - [templates/deferred-work.md](full/templates/deferred-work.md)를 추가해 `bstack-build`/`bstack-code-review`가 범위 밖 부채를 기록하고, 다음 Plan/Build 초입에서 경로 매칭 항목을 자동 surfacing하며, `bstack-tickets` Epic 마감 시 일괄 정산(`resolved`/`promoted`/`dropped`)하도록 루프를 닫았습니다.
  - [references/parallel-auto.md](full/references/parallel-auto.md)에 파일 비겹침(`touched_paths`/`parallel_group`, 2~4 worktree 상한), 무인 체크포인트(`plan_checkpoint`/`done_checkpoint`), intent gap 시 `.patch` 보존 롤백, 5-key 오케스트레이터 JSON 요약을 정의했습니다.
  - `bstack-brief`에 `template-prfaq.md` (PRFAQ 건틀릿), `bstack-ux`에 `template-ux-system.md` (Anti-Slop `DESIGN.md`/`EXPERIENCE.md` + 6-State Matrix) 및 온디맨드 [references/design-md-spec.md](full/references/design-md-spec.md)(`DESIGN.md` YAML 토큰 스펙 + 외부 디자인 툴 브리지), `bstack-code-design`에 온디맨드 [references/deep-modules.md](full/references/deep-modules.md)(Deep Modules 어휘 + 얕은 모듈 개선 스캔)을 추가하고, `bstack-build` 내장 리뷰와 단독 `bstack-code-review`의 중복 실행 방지 경계를 명시했습니다.
  - `bstack-party` 로스터를 **7개 페르소나 전체**로 확장해 범위·분할·재계획/출시 기준 안건에 **Sofia (`bstack-product-owner`)**, Brownfield/레거시 안건에 **Matt (`bstack-matt`)**, 개발·구현·리팩토링·검증 안건에 **Poteto (`bstack-poteto`, `Writable: none` 읽기 전용)**가 주제에 맞춰 자동 참여하도록 개선하고, `GLOSSARY.md` 공유 어휘 연결 및 24 Principles 1줄 조향 가이드를 추가했습니다.
  - 개발 저장소 전용 `evals/` 스위트(`evals/trigger-matrix.json` 24스킬 전수 38쿼리 + `evals/invariants/cases.json` 핵심 불변식 8케이스)를 추가하고 `verify_release.py`에서 24스킬 커버리지·업그레이드 정리·worktree/poly-repo 상속·`.bstack/custom/` 보존을 자동 검증합니다. [검증 리포트](VALIDATION_0.1.0.md) · [체크섬](CHECKSUMS_0.1.0.txt) · [Core ZIP](https://github.com/yeomin4242/Bstack/releases/tag/0.1.0) · [Full ZIP](https://github.com/yeomin4242/Bstack/releases/tag/0.1.0) · [npm 설치용 tarball](https://github.com/yeomin4242/Bstack/releases/tag/0.1.0)

## 0.0.8

- **Bstack 3축 Flow 고도화 (정방향 인계 · 역방향 루프백 · 컨텍스트 위생 · 권한 게이트)**:
  - `FINAL_WORKFLOW.md`, `workflows/bmad/handoff.md`, `references/routing.md`, `docs/workflows/planning*.md`에 **Matt (Brownfield 병렬 진입) → BMAD / Poteto** 인계 계약과 **구현 중 역방향 루프백**(요구사항 충돌 → Sofia `replan` / 레거시 트레이드오프 안개 → `bstack-grill`)을 반영했습니다.
  - `references/routing.md`에 단계 경계 컨텍스트 위생 규칙(`Grill → Plan` 사용자 확정 후 Continue, `Plan → Build` 새 세션 권장, `Wayfinder` 1노드 = 1세션, `Build → Code Review` 독립 컨텍스트)을 추가했습니다.
  - `skills/bstack/SKILL.md`에 `bstack-grill`/`bstack-wayfinder` Hard Human Gate 및 Core의 Wayfinder 안내를, `skills/bstack-build/SKILL.md`에 구현 중 루프백을, `engineering/playbooks/multi-phase-plan.md`에 `decision-brief`/`wayfinder-map` 단독 구현 승인 금지 가드를, `references/source-lock.md`에 `mattpocock/skills` 출처를 반영했습니다.
- **스킬 이름·경계·오너 정합성 정리**:
  - Poteto 코드 레벨 설계 스킬 `bstack-architect`를 **`bstack-code-design`**으로 리네임해 Winston 에이전트(`bstack-architect`) 및 스킬(`bstack-architecture`)과의 이름 충돌을 완전히 제거했습니다.
  - `bstack-how` vs `bstack-walkthrough`, `bstack-correct` vs `bstack-reflect`의 트리거 설명을 선명하게 구분했습니다.
  - `bstack-shard` 오너를 `poteto`에서 `analyst` (Mary)로 맞춰 문서/자료 처리 역할 일관성을 확보했습니다. [Core ZIP](https://github.com/yeomin4242/Bstack/releases/tag/0.0.8) · [Full ZIP](https://github.com/yeomin4242/Bstack/releases/tag/0.0.8) · [npm 설치용 tarball](https://github.com/yeomin4242/Bstack/releases/tag/0.0.8)

## 0.0.7

- **남아 있던 BMAD 업스트림 참조 잔재 전수 정리 (`0건` 달성)**:
  - `agents/architect.md`, `agents/ux-designer.md`, `skills/bstack-brainstorm/SKILL.md`, `skills/bstack-retro/SKILL.md`, `workflows/bmad/spec.md`의 미존재 `.py` 스크립트(`list_templates.py`, `ideas.py`, `git_evidence.py`, `memlog.py`) 참조를 직접 파일/디렉터리/`git` 점검으로 정리했습니다.
  - 9개 스킬(`bstack-brainstorm`, `bstack-code-review`, `bstack-customize`, `bstack-eval`, `bstack-project-context`, `bstack-research`, `bstack-retro`, `bstack-review`, `bstack-shard`)에 남아 있던 미존재 `references/*.md` 포인터 52건을 인라인 지침으로 정제해 에이전트가 없는 파일을 찾다 헤매는 문제를 제거했습니다.
- **Brownfield 진입 가이드 및 자동 제안 보강**:
  - `docs/usage.md` · `docs/usage.ko.md`에 Brownfield 진입 시나리오(`bstack-project-context` · `bstack-verify` 1회 세팅 → `bstack-grill` / `bstack-wayfinder` → 중규모 이상 Plan 선행 후 `bstack-build` → 반복 실수 시 `bstack-correct`)를 추가했습니다.
  - `references/routing.md`와 `skills/bstack-build/SKILL.md`에 중규모 이상 변경 시 Plan-only 선행 권장, `AGENTS.md` 또는 로컬 검증 하네스 부재 시 `bstack-project-context` / `bstack-verify` 1회 실행 비차단 안내(1줄)를 반영했습니다. [Core ZIP](https://github.com/yeomin4242/Bstack/releases/tag/0.0.7) · [Full ZIP](https://github.com/yeomin4242/Bstack/releases/tag/0.0.7) · [npm 설치용 tarball](https://github.com/yeomin4242/Bstack/releases/tag/0.0.7)

## 0.0.6

- **호스트 중립성 및 미존재 스크립트·명령 누수 전수 정제** (Core·Full 양쪽 0 leaks 달성):
  - `bstack-verify`: Cursor 전용 `.cursor/skills/verify-<app>/` 하드코딩을 활성 호스트 스킬 루트(`<host-skills-dir>/verify-<app>/`)로, 미존재 `references/feature-map-example/`·`/maintain-verification-skill`을 본문 4개 H2 구조 및 `bstack-verify` 자체 유지보수 패스로 정리했습니다.
  - `bstack-reflect` · `poteto-mode.md` · `authoring-a-skill.md` · `bstack-how` · `bstack-swarm`: Cursor 전용 경로·`subagent_type: "poteto-agent"`/`generalPurpose`·`environment: "cloud"`·`cloud_base_branch`를 호스트 중립 `delegation.md` 기반 위임 표현으로 통일했습니다.
  - `bstack-formal` · `worktree-cleanup.md`: Bstack에 없는 `/statechart`·`/maintain-formal-verification-skill`·`scripts/worktree-audit.sh` 참조를 `bstack-formal` 자체 재검증 및 표준 `git worktree list --porcelain` 절차로 대체했습니다.
  - BMAD 업스트림 스크립트 잔재 전수 제거: `agents/product-owner.md`, `workflows/bmad/{board,slice,spec}.md`, `bstack-{architecture,brief,discover,prd,ux,forge-idea,code-review,qa,retro}`에서 미설치 스크립트(`tickets.py`, `progress.py`, `spec_lint.py`, `resolve_*.py`) 참조를 모두 직접 파일·TOML·마커 점검 지침으로 정리했습니다.
  - `references/host-adapters.md`에 `0.0.5` 기준 구성(`Skill 31/40개`, `bstack-matt` 포함 에이전트 7개)을 반영했습니다. [Core ZIP](https://github.com/yeomin4242/Bstack/releases/tag/0.0.6) · [Full ZIP](https://github.com/yeomin4242/Bstack/releases/tag/0.0.6) · [npm 설치용 tarball](https://github.com/yeomin4242/Bstack/releases/tag/0.0.6)

## 0.0.5

- Brownfield(기존 코드베이스) 의사결정 탐색 전담 페르소나 **Matt (`agents/matt.md`, Brownfield Navigator)**와 `mattpocock/skills`(`6634aff3416b6cd9cc6ac825ab68349096ff35eb`, MIT) 기반 스킬 2종을 추가했습니다.
  - **`bstack-grill` (Core)**: 코드 팩트는 Read-only 서브에이전트(미지원 호스트는 현재 세션 짧은 조회)로 직접 확인하고, 유저에게는 의존성이 풀린 결정(Frontier)만 라운드 단위로 집요하게 물어 Design Tree를 수렴합니다. 제품 코드/테스트/`tickets.toml` 수정 금지, 3~4라운드 초과 시 `[ASSUMPTION]` 마감 또는 승격(Core/Full 분기) 탈출구, `artifact_type: decision-brief` 인계를 적용했습니다.
  - **`bstack-wayfinder` (Full)**: 한 세션에 안 담기는 대형 Brownfield 안개를 로컬 `_bstack-output/wayfinder/<slug>/map.md`의 One-way door 결정 노드(`DEC-xx`, 3~10개)로 관리합니다. `baseline_revision` + `watched_paths` 기반 Drift 재확인, `depends_on` 연쇄 재검토, `needs_probe` Poteto 루프백, 완료 시 `status: handed-off` 인계(소규모 Poteto / 대규모 Winston·Sofia `sources:`)를 적용했습니다.
- `references/routing.md` Owner 표에 Matt을 추가하고 `/bstack` 멀티 스테이지에서 `bstack-grill`·`bstack-wayfinder`를 Hard Human Gate(자가 답변 금지)로 지정했습니다. `bstack-party` 로스터에서는 Matt을 제외해 다자 토론(`Party`)과 1:1 수렴(`Grill`) 경계를 유지했습니다.
- 배포 구성을 **Agent 7개 · Core 31 / Full 40**으로 갱신하고 `THIRD_PARTY_NOTICES.md`, `licenses/mattpocock-skills.txt`, `HOST_CHECKLIST.md`(H37–H38 부정 테스트) 및 CLI·플러그인 매니페스트를 `0.0.5`로 맞췄습니다. [Core ZIP](https://github.com/yeomin4242/Bstack/releases/tag/0.0.5) · [Full ZIP](https://github.com/yeomin4242/Bstack/releases/tag/0.0.5) · [npm 설치용 tarball](https://github.com/yeomin4242/Bstack/releases/tag/0.0.5)

## 0.0.4

- BMAD-METHOD(`466d3822ba28eeff215d08a52500b2aa4df06cf3`)와 pstack(`0e62c9820c8b4a4b755e5fd3d7942635298fdd4d`)의 최신 업스트림 원문 프롬프트를 에이전트·플레이북·원칙·PO 워크플로·스킬에 직접 번들하고, 미설치 외부 스크립트 및 Cursor 전용 명령을 멀티 호스트 Bstack 지침으로 정리했습니다.
  - `bstack-code-review`에 `edge-case-hunter` / `verification-gap` 리뷰어 렌즈 프롬프트를 내장하고, `workflows/bmad/spec.md`에 PO `validate-checks`를, `engineering/poteto-mode.md`에 `unslop` 규칙을, `engineering/playbooks/babysit.md`에 `bugbot-triage`를, 기획 문서 스킬 5종에 `bmad-facilitate` `finalize` 절차를 통합했습니다.
- `bstack-party`에서 참여 역할 후보군이나 선택지 후보안이 보이지 않던 문제를 수정했습니다.
  - Canonical Bstack Party Roster(참여/대기 역할 표)와 번호가 붙은 후보안(`Option A/B/C...`) 및 Candidate Options Comparison Matrix를 필수 출력 블록으로 고정했습니다.
  - 호스트에 `bstack-<role>` 네이티브 하위 에이전트가 없으면 일반 읽기 전용 워커(`fallback-worker`)에 `agents/<role>.md` 프로필을 전달해 자동 폴백하고, 위임 불가 또는 `--mode session` 시 `SIMULATED (session mode)`로 명시합니다. `PENDING`/`PARTIAL` 조기 반환 시에도 후보안 목록·역할 상태표·이미 도착한 의견을 유지합니다.
  - Codex `.codex/agents/bstack-*.toml` 생성 시 각 BMAD 페르소나의 실제 설명과 Party 후보안 평가 지침을 반영합니다.
- `bstack` CLI에 `--global` (`-g`) 전역 설치·상태 확인, 관리 파일만 안전하게 제거하는 `uninstall`, 그리고 기존 미관리/수정 Bstack 파일 정리용 `--force` 옵션을 추가했습니다. 전역 설치는 `~/.bstack/plugin/`에 번들을 저장하고 플랫폼별 전역 스킬·에이전트 경로에 절대 경로로 등록합니다.
- 업스트림 재동기화 도구(`docs/validation/tools/sync_upstream.py`)를 추가하고, `verify_release.py`에 중복 섹션·미해결 Jinja·비호환 명령어 및 BMAD 원본 스킬명 누수·Party 필수 블록·5개 플랫폼 프로젝트/`--global` CLI 설치 및 링크 전수 검사를 추가했습니다. [Core ZIP](https://github.com/yeomin4242/Bstack/releases/tag/0.0.4) · [Full ZIP](https://github.com/yeomin4242/Bstack/releases/tag/0.0.4) · [npm 설치용 tarball](https://github.com/yeomin4242/Bstack/releases/tag/0.0.4)

## 0.0.3

- Antigravity에서 하위 에이전트 호출과 결과 도착을 구분합니다. Party가 먼저 반환되면 대기 중인 역할과 받은 의견을 표시합니다.
- `bstack status`가 CLI 버전과 플랫폼별 하위 에이전트 정의를 확인합니다.
- 기존 설치에서 `npx bstack-cli@latest install --yes`로 업데이트하는 방법을 문서에 추가했습니다. 공개된 `0.0.1`에서 설정과 프로젝트 문서를 유지하고, 직접 수정한 관리 파일을 만나면 변경 없이 멈추는 것을 확인했습니다.
- Build는 작업 단위의 위임과 검증 상태를 Plan에 기록하고 재개할 때 기존 결과를 확인합니다.
- 설치 화면과 문서에 Grok Build 데스크톱의 새 이름을 반영했습니다. `--tools grok-build`와 `--tools cursor`는 같은 프로젝트 구성을 사용합니다.
- Codex 프로젝트 설치에 여섯 역할을 등록하고 Party, Arena, Swarm, Code Review, Eval의 하위 에이전트 호출을 보강했습니다. [Core ZIP](https://github.com/yeomin4242/Bstack/releases/tag/0.0.3) · [Full ZIP](https://github.com/yeomin4242/Bstack/releases/tag/0.0.3) · [npm 설치용 tarball](https://github.com/yeomin4242/Bstack/releases/tag/0.0.3)

## 0.0.2

- npm 패키지에 공개 GitHub 저장소와 프로젝트 홈페이지를 등록했습니다.
- 두 README에서 영문·한국어 사용 가이드, Mermaid 작업별 흐름도, 설치 GIF로 바로 이동할 수 있습니다.
- CLI와 Core·Full 플러그인 버전을 `0.0.2`로 맞췄습니다. [Core ZIP](https://github.com/yeomin4242/Bstack/releases/tag/0.0.2) · [Full ZIP](https://github.com/yeomin4242/Bstack/releases/tag/0.0.2) · [npm 설치용 tarball](https://github.com/yeomin4242/Bstack/releases/tag/0.0.2)

## 0.0.1

Core 30과 Full 38은 같은 이름의 로컬 플러그인으로 배포합니다. 두 변형의 `VERSION`과 Cursor·Claude Code·Codex Manifest, 배포 안내와 ZIP 파일명에 `0.0.1`을 사용합니다. 비교 출처는 원래의 v0.2.2 입력본입니다.

배포 작업본과 npm 패키지 내부에서 `release/core/`와 `release/full/`을 사용합니다. ZIP 이름에도 변형과 버전을 표시합니다. [Core ZIP](https://github.com/yeomin4242/Bstack/releases/tag/0.0.1) · [Full ZIP](https://github.com/yeomin4242/Bstack/releases/tag/0.0.1)

| 변경 파일 | 사용자에게 보이는 동작 |
|---|---|
| `skills/bstack/SKILL.md`, `skills/bstack-build/SKILL.md`, `references/routing.md`, `references/contracts.md`, `engineering/references/routing.md`, `engineering/playbooks/multi-phase-plan.md`, `workflows/bmad/handoff.md`, `templates/story-plan.md` | 단일 Entry도 Plan-only 호출로 계획 파일을 만들고 종료합니다. 별도로 Build를 요청해야 구현하며 첫 코드 편집 직전에 기준 HEAD를 기록합니다. |
| `workflows/bmad/slice.md`, `templates/ticket-tree-examples.md`, `skills/bstack-stories/SKILL.md`, `references/tickets.md` | 새 Entry는 정제된 Epic을 소유자로 둡니다. 독립 작업은 backlog 또는 직접 Poteto 요청으로 처리합니다. 기존 Initiative 직속 Entry는 경로와 ID를 보존합니다. |
| `workflows/bmad/board.md`, `skills/bstack-tickets/SKILL.md`, `templates/memlog-example.md`, `templates/story-plan.md` | Ticket 완료는 소유 Ticket의 승인 기록 또는 프로젝트가 지정한 트래커에서 읽습니다. Plan의 실행 상태와 완료 판정을 따로 표시합니다. |
| `E2E_TICKET_ACCEPTANCE.md`, `HOST_CHECKLIST.md`, `HOST_EXECUTION_STATUS.md`, `DISTRIBUTION.md`, `adapters/codex/README.md`, `FINAL_REVIEW.md`, `FINAL_WORKFLOW.md`, `README.md`, `README.ko.md`, `PACKAGE_VARIANT.md` | 호스트·변형별 파일럿과 배포 기준, 실제 테스트 상태, Codex 네이티브 Skill 이름을 제공합니다. Shipping의 실제 병합과 기대된 차단을 별도 판정합니다. |

실제 시험의 범위와 로그는 [검증 보고서](FINAL_VALIDATION.md)에 있습니다.

프로젝트용 `bstack` CLI에서 Core·Full과 Codex·Claude Code·Cursor·Google Antigravity(`agy`)·Gemini CLI를 선택할 수 있습니다. Antigravity는 `.agents/skills/`에서 Skill을 읽고 `.agents/agents/`에 BMAD 하위 Agent를 등록합니다. Codex와 Antigravity, 그리고 함께 선택한 Cursor·Gemini CLI는 Skill 폴더를 공유합니다. 기존 사용자 파일과 충돌하면 쓰기 전에 멈춥니다. [CLI 설치 및 프로젝트 구조](../docs/installation.md)

터미널에서 `bstack`을 실행하면 ASCII 배너와 설치 메뉴가 열립니다. Core·Full 설명을 읽고 방향키로 고르며, 플랫폼은 스페이스바로 여러 개 선택합니다. 완료 화면에서 Skill 경로와 카탈로그, 설정 파일, 플랫폼별 첫 호출, 상태 확인과 재설치 인수를 확인합니다. [설치 메뉴 사용법](../docs/installation.md#터미널에서-선택) · [Core·Full 구성](../docs/installation.md#core-30과-full-38-구성)

새 Bstack 산출물은 기본적으로 프로젝트의 `_bstack-output/`에 저장합니다. 설치 화면 또는 `--output-folder`에서 경로를 지정하고, 설치 후에는 `bstack config --output-folder`로 바꿀 수 있습니다. 설정은 `.bstack/config.json`에 저장되며 기존 산출물은 현재 경로에서 계속 작업합니다. [산출물 경로 설정](../docs/installation.md#산출물-경로-설정)

Bstack 자체 코드와 문서에 MIT 라이선스를 적용했습니다. README에 BMAD-METHOD와 pstack의 출처를 명시했고, npm 배포 파일과 Core·Full ZIP에 Bstack의 `LICENSE`, 제3자 고지, 고정 커밋의 원본 라이선스 전문을 동봉했습니다. [Bstack MIT 라이선스](../LICENSE) · [제3자 고지](../THIRD_PARTY_NOTICES.md)

## Codex 후속 검증에서 고친 동작

Core의 Build 직접 호출에 계획만 요청했을 때 기존 Plan이 수정됐습니다. 두 변형의 `skills/bstack-build/SKILL.md`에서 계획 전용 요청의 종료 조건을 앞에 배치하고, 기존 Plan을 포함한 파일 쓰기를 허용하지 않는다고 명시했습니다. 이 경우 Codex에는 `bstack:bstack`을 선택하라고 안내합니다.

Full의 첫 Build는 제품 코드 편집 이후에 Plan baseline을 기록했습니다. 두 변형 모두 첫 코드 편집이나 구현 위임 전에 baseline을 Plan에 쓰고 다시 읽게 했습니다. 재개 시에는 기존 baseline과 현재 HEAD를 각각 읽습니다.

Core의 중단 기록에 잘못된 PRD 상대 링크가 생겼습니다. 변경된 Plan의 참조는 Plan 파일이 있는 폴더를 기준으로 확인하도록 Build 지침을 보강했습니다.

## Ticket 경로 보강

- Build는 Ticket의 소유 경로와 로컬 ID를 먼저 확인합니다. 기존 Initiative 직속 Entry의 경로 판단이 남아 있으면 Build와 Plan-only 모두 파일 쓰기 전에 멈춥니다.
- Board는 기존 직속 Entry의 위치와 계획 상태를 표시하고, 실행 인계 가능 여부를 따로 보여 줍니다.
- 티켓 없는 소규모 직접 수정은 기존 코드와 실행 결과를 확인하며 별도 Ticket이나 Story Plan을 생성하지 않습니다.

## Codex 갱신과 재검증

- 같은 버전의 로컬 소스를 교체한 다음 네이티브 설치를 다시 실행하는 절차를 Codex 설치 안내에 추가했습니다.
- 동일 버전 갱신과 Build·재개·Board 재실행 스크립트는 로컬에 보관합니다.
- 격리된 Gitea의 실제 PR과 트래커로 Shipping의 병합·보류, Board의 상태 분리와 기준 선택을 검증했습니다. 검증 절차와 ZIP 검사 코드를 저장소에 남겼습니다.

## 병합 직전 변경 방어

- Forge가 이전 head를 거절하면 기존 시도를 끝내고 최신 PR 상태를 다시 조회합니다. 새 head/base에 맞는 검증을 요구하고 자동 재시도와 대기열 등록을 금지합니다.
- 첫 Gitea 시험에서는 base가 최종 조회 뒤 이동해도 병합됐습니다. 정확한 base 고정이 승인 조건이면 쓰기 시점에 그 SHA를 강제하는 기능이 확인된 경우에만 병합을 요청합니다.
