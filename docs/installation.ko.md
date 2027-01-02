# Bstack 설치 및 운영 가이드

[English](installation.md)

**Node.js 22 이상**이 필요합니다. 설치할 프로젝트 루트에서 실행하거나, 사용자 전역 설치 시 `--global`을 붙입니다.

## 대화형 설치

```sh
npx bstack-cli
```

설치 화면이 열리면 방향키로 **Core 18** 또는 **Full 24**를 고르고 Enter를 누릅니다. 플랫폼 목록에서는 방향키로 이동하고 스페이스바로 여러 플랫폼을 선택한 뒤 Enter로 설치합니다. Google Antigravity의 `agy`를 쓰면 **Google Antigravity (agy)**를 선택합니다. 처음 설치할 때는 Core와 Codex가 기본이며, 다시 실행하면 저장된 선택을 보여줍니다. Esc로 취소할 수 있습니다.

완료 화면에서 설치 위치, 산출물 경로, `CATALOG.md`, 호스트별 첫 호출 방법을 확인합니다.

## 기존 설치 업데이트

프로젝트 루트에서 아래 명령을 실행합니다. 기존 Core·Full 선택, 플랫폼, 산출물 경로, 작성된 문서를 그대로 유지합니다.

```sh
npx bstack-cli@latest install --yes
npx bstack-cli@latest status
```

직접 변경한 관리 파일이 있으면 설치기가 경로를 표시하고 업데이트 전에 멈춥니다. 재사용할 규칙은 `.bstack/custom/`으로 옮기거나 변경을 보존한 뒤 충돌을 정리하고 다시 실행하세요. 업데이트 후에는 코딩 도구에서 **새 세션**을 시작합니다.

## 산출물 경로 설정

기본값은 프로젝트의 `_bstack-output/`입니다. 대화형 설치에서 원하는 경로를 입력하거나 자동 설치 시 `--output-folder docs`를 지정할 수 있습니다. 설치 후 변경하려면:

```sh
npx bstack-cli config --output-folder docs
```

`--output-folder`를 생략하면 현재 경로를 표시합니다. 설정은 `.bstack/config.json`의 `output_folder`에 저장됩니다(프로젝트 루트 기준 상대 경로 또는 절대 경로). Linked Git worktree에 로컬 설정이 없으면 메인 체크아웃의 `.bstack/config.json`을 자동으로 상속합니다. ZIP 설치 방식은 프로젝트 루트에 같은 설정 파일을 직접 만들면 됩니다.

```json
{
  "output_folder": "docs"
}
```

새 PRD·Ticket·Plan에 적용되며, 기존 파일은 원래 위치에서 이어서 씁니다. 티켓에 연결된 Plan과 `*-result.md`는 해당 티켓 옆에 작성됩니다.

## Core 18과 Full 24 구성

**Core 18**은 Reframe·브레인스토밍/Forge·근거 조사/Distill·기획부터 Brownfield 그릴링/Wayfinder, Sofia 통합 티켓·회고, 코드 탐색·설계, Poteto 구현/`TEST`-only/simplify, 코드·문서 리뷰, 실제 표면 검증, PR 점검·배포, 가드레일 경화까지 모두 포함합니다.

| 영역 | Core Skill (18개) |
| --- | --- |
| 시작·설정·컨텍스트·커스터마이즈 | `bstack` (`/bstack setup`, `/bstack context`, `/bstack customize`) |
| 용어 재정의·사고·조사·Brief | `bstack-reframe`, `bstack-brainstorm` (`diverge`/`forge`), `bstack-research` (`recon`/`distill`/`shard`), `bstack-brief` |
| 제품·설계 | `bstack-prd`, `bstack-ux`, `bstack-architecture` |
| Brownfield 의사결정 | `bstack-grill` (단일 `decision-brief`, 멀티세션 Wayfinder `map.md`) |
| 티켓·회고 (Sofia 통합) | `bstack-tickets` (`spec`/`slice`/`board`/`replan`/`retro`) |
| 코드 탐색·설계·구현·경화 | `bstack-explore` (`how`/`why`/`impact`/`walkthrough`), `bstack-code-design`, `bstack-build` (Build/`TEST`-only/`simplify`), `bstack-correct` (`correct`/`reflect`) |
| 리뷰·검증 | `bstack-code-review` (코드 리뷰 + 문서 리뷰), `bstack-verify` |
| PR 점검·배포 | `bstack-babysit`, `bstack-ship` |

**Full 24**는 Core 18개에 다음 고급 Skill 6개를 추가합니다.

| 추가 Skill (6개) | 역할 |
| --- | --- |
| `bstack-party` | 참여 역할 후보군과 번호가 붙은 선택지 후보안(`Option A/B/C...`)을 명시하고 비교 매트릭스로 정리합니다. |
| `bstack-interrogate` | 재현 가능한 반증 프로브로 구현이나 설계의 숨은 결함을 드러냅니다. |
| `bstack-arena` | 격리된 후보 구현이나 설계를 비교 평가합니다. |
| `bstack-swarm` | 서로 독립적인 작업을 병렬 워커로 분배합니다. |
| `bstack-formal` | 중요한 불변 조건을 형식 추론·모델 체킹으로 검증합니다. |
| `bstack-eval` | 사람 예시 채점(`PASS`/`MID`/`FAIL`) 교정과 블라인드 A/B 비교로 Bstack 스킬을 평가합니다. |

일부 고급 스킬은 호스트의 하위 에이전트 위임이나 검증 도구 실행 기능이 필요합니다. [Core 카탈로그](../release/core/CATALOG.md) · [Full 카탈로그](../release/full/CATALOG.md)

## 비대화형 · 전역 · 오프라인 설치

```sh
# 프로젝트 로컬 비대화형 설치
npx --yes bstack-cli install \
  --directory /path/to/project --variant full --tools codex,claude-code,cursor,antigravity --yes
npx bstack-cli status --directory /path/to/project

# 사용자 전역($HOME) 설치 · 상태 확인 · 제거
npx --yes bstack-cli install --global --variant full --tools codex,claude-code,antigravity,gemini --yes
npx bstack-cli status --global
npx bstack-cli uninstall --global
```

- `npx bstack-cli --list-tools`로 플랫폼 ID를 확인할 수 있습니다(`antigravity`·`agy`·`antigravity-cli`는 동일, `grok-build`·`cursor`는 동일).
- `--global`(`-g`)은 `--directory`와 함께 쓸 수 없습니다. 전역 설치는 `~/.bstack/plugin/`에 원본 번들을 두고 각 플랫폼의 전역 경로(`~/.agents/skills/`, `~/.codex/agents/`, `~/.claude/skills/`, `~/.claude/agents/`, `~/.gemini/config/skills/`, `~/.gemini/agents/` 등)에 절대 경로 참조로 등록합니다.
- `uninstall`은 `.bstack/install.json`에 기록된 관리 파일만 제거하고 `.bstack/config.json`, `.bstack/custom/`, 사용자 산출물(`_bstack-output/` 등)은 보존합니다. 직접 수정된 관리 파일을 의도적으로 덮어쓰거나 삭제할 때만 `--force`를 사용합니다.
- **오프라인 설치:** 인터넷이 연결된 환경에서 `npm pack bstack-cli`로 tarball을 만든 뒤 대상 환경에서 `npx --offline --yes file:/path/to/bstack-cli-<version>.tgz`를 실행합니다. 저장소를 클론한 경우 `node /path/to/Bstack/cli/bstack.mjs`로도 실행할 수 있습니다.

## 플랫폼에서 시작

| 플랫폼 | 프로젝트 경로 | 새 세션에서 선택 |
| --- | --- | --- |
| Codex | `.agents/skills/`, `.codex/agents/` | `$bstack`, `$bstack-prd` |
| Claude Code | `.claude/skills/`, `.claude/agents/` | `/bstack`, `/bstack-prd` |
| Grok Build 데스크톱 (구 Cursor) | `.cursor/skills/`, `.cursor/agents/` | `/bstack`, `/bstack-prd` |
| Google Antigravity (`agy`) | `.agents/skills/`, `.agents/agents/` | `/skills`로 확인한 뒤 `/bstack` 또는 `/bstack-prd` 실행 |
| Gemini CLI | `.gemini/skills/`, `.gemini/agents/` | `/skills list`로 확인한 뒤 `bstack-prd` 스킬 사용 요청 |

프로젝트를 신뢰한 뒤 새 세션을 여세요. Antigravity 세션이 이미 열려 있으면 `/skills reload`로 갱신하고, Gemini CLI는 `gemini skills list`로 설치를 확인할 수 있습니다. 계정·로그인·모델은 각 플랫폼에서 선택합니다. [Grok Build Skill 경로](https://docs.grok.com/build/agents-window/skills) · [Antigravity Skill](https://antigravity.google/docs/skills?app=antigravity) · [Codex CLI](https://developers.openai.com/api/reference/cli) · [Claude Code Skill](https://code.claude.com/docs/en/skills) · [Gemini CLI Skill](https://geminicli.com/docs/cli/skills/)

실전 프롬프트와 워크플로 예제는 [사용 가이드](usage.ko.md)를 참고하세요.

## Poteto 모드와 구현 위임

Core와 Full 모두 `bstack-poteto`를 구현 하위 에이전트로 등록합니다. 현재 세션에서 `bstack-build`에 구현할 계획 파일을 전달하면, Build가 Poteto 모드에서 범위를 나눠 `bstack-poteto`에 맡기고 결과를 검증합니다.

| 도구 | 현재 세션에서 Build 시작 |
| --- | --- |
| Codex | `$bstack-build`를 선택하고 계획 경로 전달 |
| Claude Code | `/bstack-build`에 계획 경로 전달 |
| Grok Build 데스크톱 | `/bstack-build`에 계획 경로 전달 |
| Google Antigravity CLI | `/bstack-build`에 계획 경로 전달 |
| Gemini CLI | "`bstack-build` 스킬로 이 계획을 구현해줘" 요청 |

`bstack`으로 계획을 먼저 저장한 뒤 새 세션에서 `bstack-build`에 전달하는 흐름을 권장합니다. [계획과 구현 예제](workflows/planning.ko.md)

## 설치 직후 프로젝트 구조

모든 플랫폼을 선택한 경우의 대표 구조입니다.

```text
project/
├── .bstack/
│   ├── install.json                  # 버전, Core·Full, 플랫폼, 관리 파일 해시
│   ├── config.json                   # 프로젝트 산출물 경로 (linked Git worktree 자동 상속)
│   ├── custom/                       # 업그레이드 안전한 팀·개인 규칙 (/bstack customize)
│   └── plugin/
│       ├── skills/                   # 선택한 변형의 원본 Skill 18개 또는 24개
│       ├── agents/                   # 7개 역할 정의
│       ├── engineering/              # Poteto 플레이북과 24개 원칙
│       ├── workflows/bmad/           # 퍼실리테이션·티켓·리뷰·Wayfinder 절차
│       ├── references/               # 공통 계약과 라우팅 규칙
│       └── templates/                # PRD·Epic·Story Plan·결과 템플릿
├── .agents/
│   ├── skills/bstack/SKILL.md        # Codex·Antigravity·Grok Build 데스크톱·Gemini CLI 공용
│   └── agents/bstack-poteto.md       # Antigravity 구현 하위 에이전트
├── .codex/agents/                    # bstack-poteto.toml·bstack-matt.toml 포함 7개 역할
├── .claude/
│   ├── skills/bstack/SKILL.md        # Claude Code용 Skill
│   └── agents/bstack-poteto.md
├── .cursor/agents/bstack-poteto.md
└── .gemini/agents/bstack-poteto.md
```

Antigravity만 선택하면 `.bstack/`과 `.agents/`가 생성됩니다. Codex와 Antigravity는 `.agents/skills/`를 공유하며, Grok Build 데스크톱 또는 Gemini CLI와 함께 선택하면 해당 경로를 공유합니다(단독 선택 시 Grok Build는 `.cursor/skills/`, Gemini CLI는 `.gemini/skills/` 사용).

팀에서 설치를 공유할 때는 `.bstack/`과 선택한 플랫폼 경로를 함께 버전 관리합니다. ZIP은 Codex·Claude Code·Cursor의 로컬 플러그인용이며, Antigravity와 Gemini CLI는 `bstack-cli`로 설정합니다.
