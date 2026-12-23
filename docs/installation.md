# Bstack 설치

Node.js 22 이상이 필요합니다. 설치할 프로젝트의 루트에서 실행합니다.

## 터미널에서 선택

```sh
npx bstack-cli
```

설치 화면이 열리면 방향키로 **Core 31** 또는 **Full 40**을 고르고 Enter를 누릅니다. 플랫폼 목록에서는 방향키로 이동하고 스페이스바로 여러 플랫폼을 선택한 뒤 Enter로 설치합니다. Google Antigravity의 `agy`를 쓰면 **Google Antigravity (agy)**를 선택합니다. 처음 설치할 때는 Core와 Codex가 기본이고, 다시 실행하면 저장된 선택을 보여줍니다. Esc로 설치를 취소할 수 있습니다.

완료 화면에서 설치 위치, 산출물 경로, 전체 Skill 목록을 담은 `CATALOG.md`, 호스트별 첫 호출을 확인합니다. `Verify`와 `Reinstall`은 위에서 실행한 `npx` 명령 뒤에 붙이는 인수입니다.

## 기존 설치 업데이트

프로젝트 루트에서 아래 명령을 실행합니다. 기존 Core·Full 선택, 플랫폼, 산출물 경로를 다시 사용하며, 작성한 문서는 기존 위치에 유지됩니다.

```sh
npx bstack-cli@latest install --yes
npx bstack-cli@latest status
```

직접 변경한 관리 파일이 있으면 설치기가 경로를 표시하고 업데이트 전에 멈춥니다. 그 파일의 변경을 보존한 뒤 충돌을 정리하고 다시 실행합니다. 업데이트가 끝나면 코딩 도구에서 새 세션을 시작합니다.

## 산출물 경로 설정

기본값은 프로젝트의 `_bstack-output/`입니다. 대화형 설치에서 `Output folder`에 `docs`나 원하는 경로를 입력할 수 있습니다. 자동 설치에서는 `--output-folder docs`를 붙입니다.

설치 후 경로만 바꾸려면 아래 명령을 사용합니다. 같은 명령에서 `--output-folder`를 생략하면 현재 경로가 표시됩니다.

```sh
npx bstack-cli config --output-folder docs
```

설정은 `.bstack/config.json`의 `output_folder`에 저장됩니다. 상대 경로는 프로젝트 루트 기준이며, 절대 경로도 지정할 수 있습니다. ZIP 방식은 프로젝트 루트에 같은 설정 파일을 만들면 됩니다.

```json
{
  "output_folder": "docs"
}
```

새 PRD·Ticket·Plan에 적용됩니다. 기존 작업은 현재 경로의 파일을 이어서 사용하고, Ticket에 연결된 Plan은 해당 Ticket 옆에 작성합니다. 이 요청에 별도 저장 경로를 지정하면 그 경로를 사용합니다. 폴더는 첫 산출물을 작성할 때 생성됩니다.

## Core 31과 Full 40 구성

**Core 31**은 Brownfield 의사결정 그릴링과 조사·기획부터 티켓, 구현, 검증, 배포까지 수행할 수 있습니다. 표에는 공개 호출 이름 31개를 기능별로 묶었습니다.

| 기능 | Core Skill |
|---|---|
| 시작·프로젝트 설정 | `bstack`, `bstack-setup`, `bstack-project-context` |
| Brownfield 의사결정 탐색 | `bstack-grill` |
| 아이디어·조사·Brief | `bstack-brainstorm`, `bstack-forge-idea`, `bstack-discover`, `bstack-research`, `bstack-ingest`, `bstack-brief` |
| 제품·설계 | `bstack-prd`, `bstack-ux`, `bstack-architecture` |
| 티켓·회고 | `bstack-epics`, `bstack-stories`, `bstack-tickets`, `bstack-retro` |
| 구현·기술 조사 | `bstack-build`, `bstack-how`, `bstack-why`, `bstack-code-design`, `bstack-impact`, `bstack-correct` |
| 리뷰·검증 | `bstack-review`, `bstack-code-review`, `bstack-interrogate`, `bstack-qa`, `bstack-verify`, `bstack-walkthrough` |
| PR 점검·배포 | `bstack-babysit`, `bstack-ship` |

**Full 40**에는 Core 31개와 다음 고급 Skill 9개가 들어 있습니다.

| 추가 Skill | 할 수 있는 일 |
|---|---|
| `bstack-wayfinder` | 한 세션에 안 담기는 대형 Brownfield 안개를 로컬 결정 지도(`map.md`)로 쪼개 해소한 뒤 Poteto·Winston·Sofia로 인계합니다. |
| `bstack-arena` | 격리된 후보 구현이나 설계를 비교합니다. |
| `bstack-swarm` | 서로 독립적인 작업을 병렬로 처리합니다. |
| `bstack-formal` | 중요한 불변 조건을 형식화하고 검증합니다. |
| `bstack-reflect` | 실제 실행 결과를 바탕으로 Agent 작업 방식을 개선합니다. |
| `bstack-party` | 참여 역할 후보군과 번호가 붙은 선택지 후보안(`Option A/B/C...`)을 명시하고, 관련 하위 에이전트(또는 폴백 워커/세션 모드)의 의견을 모아 후보안 비교 매트릭스로 정리합니다. |
| `bstack-shard` | 큰 자료를 출처 참조가 남는 작업 단위로 나눕니다. |
| `bstack-eval` | 측정 기준과 블라인드 과제로 Bstack Skill을 평가합니다. |
| `bstack-customize` | 팀의 역할 설정, Skill 호출 조건, 템플릿을 조정합니다. |

일부 고급 Skill을 실제로 실행하려면 호스트에서 작업자나 검증 도구를 사용할 수 있어야 합니다. [Core 카탈로그](../release/core/CATALOG.md) · [Full 카탈로그](../release/full/CATALOG.md)

## 한 줄로 설치하거나 설정 변경

```sh
npx --yes bstack-cli install \
  --directory /path/to/project --variant full --tools codex,claude-code,cursor,antigravity --yes
npx bstack-cli status \
  --directory /path/to/project
```

인터넷 연결 없이 설치하려면 연결된 환경에서 `npm pack bstack-cli`로 tarball을 받은 뒤 대상 환경에서 `npx --offline --yes file:/path/to/bstack-cli-<version>.tgz`를 실행합니다. 저장소를 내려받은 경우 `node /path/to/Bstack/cli/bstack.mjs`로도 설치 메뉴를 열 수 있습니다.

`npx bstack-cli --list-tools`로 플랫폼 ID를 확인합니다. `antigravity`, `agy`, `antigravity-cli`는 같은 선택으로 처리합니다.

`--directory`가 없으면 현재 폴더에 설치합니다. 사용자 전역으로 설치·업데이트하거나 상태를 확인하려면 `--global`(`-g`)을 사용합니다(`--directory`와 함께 쓸 수 없음). 이미 수동 설치된 관리 경로를 덮어써 정리할 때만 `--force`를 붙입니다.

```sh
npx --yes bstack-cli install --global --variant full --tools codex,claude-code,antigravity,gemini --yes
npx bstack-cli status --global
npx bstack-cli uninstall --global
```

전역 설치는 `~/.bstack/plugin/`에 원본 번들을 두고 각 플랫폼의 전역 스킬·에이전트 경로(`~/.agents/skills/`, `~/.codex/agents/`, `~/.claude/skills/`, `~/.claude/agents/`, `~/.gemini/config/skills/`, `~/.gemini/agents/` 등)에 절대 경로 참조로 등록합니다. `uninstall`은 `.bstack/install.json`에 기록된 관리 파일만 제거하고 `.bstack/config.json`과 사용자가 작성한 산출물(`_bstack-output/` 등)은 보존합니다. 직접 수정된 관리 파일이 있으면 변경 전에 멈추며, 의도적으로 삭제할 때만 `--force`를 사용합니다.

설정을 바꾸려면 같은 프로젝트(또는 `--global`)에서 `install`을 다시 실행합니다. `--tools`에 새로 지정한 목록이 이전 목록을 대체합니다. 생략한 옵션에는 기존 선택을 사용합니다.

`status`는 설치 버전과 실행 중인 CLI 버전, 관리 파일, 선택한 플랫폼의 하위 에이전트 정의를 확인합니다. 누락되거나 수정된 파일은 경로와 함께 보고합니다. 버전이 다르면 설치판과 같은 버전의 CLI로 확인하거나 사용하려는 버전으로 다시 설치합니다. 호스트에서 실제로 불러오는지 확인하려면 신뢰한 프로젝트의 새 세션에서 스킬을 호출합니다.

## 플랫폼에서 시작

| 플랫폼 | 프로젝트 경로 | 새 세션에서 선택 |
|---|---|---|
| Codex | `.agents/skills/`, `.codex/agents/` | `$bstack`, `$bstack-prd` |
| Claude Code | `.claude/skills/`, `.claude/agents/` | `/bstack`, `/bstack-prd` |
| Grok Build 데스크톱 (구 Cursor) | `.cursor/skills/`, `.cursor/agents/` | `/bstack`, `/bstack-prd` |
| Google Antigravity (`agy`) | `.agents/skills/`, `.agents/agents/` | `/skills`로 확인하고 `/bstack` 또는 `/bstack-prd` 실행 |
| Gemini CLI | `.gemini/skills/`, `.gemini/agents/` | `/skills list`로 확인한 뒤 `bstack-prd Skill을 사용해 PRD 초안을 작성해줘`처럼 요청 |

Grok Build 데스크톱에는 `--tools grok-build` 또는 기존 `--tools cursor`를 사용합니다. 두 옵션은 같은 플랫폼을 선택합니다. 별도 `grok` 터미널 앱의 Skill과 하위 에이전트 설정 경로는 데스크톱과 다릅니다. [Grok Build 공식 발표](https://grok.com/news/cursor-is-now-grok-build) · [Grok Build Skill 경로](https://docs.grok.com/build/agents-window/skills) · [Grok Build 하위 에이전트 경로](https://docs.grok.com/build/agents-window/subagents)

프로젝트를 신뢰한 뒤 해당 폴더에서 새 세션을 시작합니다. Antigravity 세션이 이미 열려 있으면 `/skills reload`로 갱신합니다. Gemini CLI도 `gemini skills list`로 설치를 확인할 수 있습니다. 계정·로그인·모델은 각 플랫폼에서 선택합니다. [Antigravity Skill](https://antigravity.google/docs/skills?app=antigravity) · [Antigravity 하위 Agent](https://antigravity.google/docs/subagents?tab=cli) · [Codex 프로젝트 설치 경로](https://developers.openai.com/api/reference/cli) · [Claude Code Skill](https://code.claude.com/docs/en/skills) · [Gemini CLI Skill](https://geminicli.com/docs/cli/skills/)

설치한 스킬에 실제로 어떤 요청을 보낼지 예제로 확인할 수 있습니다. [사용 가이드](usage.ko.md)

## Poteto 모드와 구현 위임

Core와 Full 모두 `bstack-poteto`를 구현 하위 에이전트로 등록합니다. 현재 세션에서 `bstack-build`에 구현할 계획 파일을 전달합니다. Build가 Poteto 모드에서 계획을 읽고, 범위를 정해 하위 에이전트에 맡긴 뒤 결과를 검증합니다.

| 도구 | 현재 세션에서 Build 시작 |
|---|---|
| Codex | `$bstack-build`를 선택하고 계획 경로를 전달합니다. |
| Claude Code | `/bstack-build`에 계획 경로를 전달합니다. |
| Grok Build 데스크톱 | `/bstack-build`에 계획 경로를 전달합니다. |
| Google Antigravity CLI | `/bstack-build`에 계획 경로를 전달합니다. |
| Gemini CLI | “`bstack-build` Skill로 이 계획을 구현해줘”라고 요청합니다. |

`bstack`에서 “계획만 저장하고 멈춰줘”라고 요청하면 계획 파일을 돌려줍니다. 이 파일을 나중에 Build에 전달하거나, 범위가 이미 정해졌다면 `bstack`에서 계획을 저장하고 이어서 구현해 달라고 한 번에 요청할 수 있습니다. [계획과 구현 예제](workflows/planning.ko.md)

## 설치 직후 프로젝트 구조

아래는 모든 플랫폼을 선택한 경우입니다. Skill과 하위 Agent는 대표 파일만 표시했습니다.

```text
project/
├── .bstack/
│   ├── install.json                  # 버전, Core·Full, 플랫폼, 관리 파일 해시
│   ├── config.json                   # 프로젝트 산출물 경로
│   └── plugin/
│       ├── skills/                   # 선택한 변형의 원본 Skill 30개 또는 38개
│       ├── agents/                   # 역할 정의
│       ├── engineering/              # 플레이북과 원칙
│       ├── workflows/bmad/           # Ticket 작성·분할·인계·상태 관리 절차
│       ├── references/               # 공통 규칙
│       └── templates/                # PRD·Epic·Story Plan 등의 템플릿
├── .agents/
│   ├── skills/bstack/SKILL.md         # Codex·Antigravity·Grok Build 데스크톱·Gemini CLI 공용
│   └── agents/bstack-poteto.md        # Antigravity 구현 하위 에이전트
├── .codex/agents/                    # Codex 역할 7개, bstack-poteto.toml·bstack-matt.toml 포함
├── .claude/
│   ├── skills/bstack/SKILL.md         # Claude Code용 Skill
│   └── agents/bstack-poteto.md
├── .cursor/agents/bstack-poteto.md
└── .gemini/agents/bstack-poteto.md
```

Antigravity만 선택하면 `.bstack/`과 `.agents/`가 생깁니다. Codex와 Antigravity는 `.agents/skills/`를 공유하며, 둘 중 하나를 Grok Build 데스크톱 또는 Gemini CLI와 함께 선택하면 그 Skill 경로도 공유합니다. 공유 경로를 만드는 플랫폼이 없을 때는 Grok Build 데스크톱이 `.cursor/skills/`, Gemini CLI가 `.gemini/skills/`를 사용합니다. Grok Build의 가져오기 설정에 따라 다른 플랫폼의 Skill도 표시될 수 있습니다.

PRD·Ticket·Plan은 해당 워크플로를 실행할 때 설정된 경로에 작성됩니다. 팀에서 설치를 공유할 때는 `.bstack/`과 선택한 플랫폼 경로를 함께 버전 관리합니다. 같은 이름의 기존 Skill이나 수정된 관리 파일을 만나면 설치를 멈추고 경로를 표시합니다. ZIP은 Codex·Claude Code·Cursor의 로컬 플러그인용이며, Antigravity와 Gemini CLI는 `bstack-cli`로 설정합니다.
