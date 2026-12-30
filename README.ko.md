# Bstack

[English](https://github.com/yeomin4242/Bstack/blob/main/README.md)

Bstack은 AI 코딩 도구에 기획, 구현, 검토 스킬을 추가합니다. 아이디어를 제품 요구사항으로 구체화하거나, 승인된 티켓의 구현 계획부터 잡을 수 있습니다. 요구사항과 티켓, 계획은 프로젝트에 남아 새 세션에서도 작업을 이어갈 수 있습니다.

## 빠른 시작

Node.js 22 이상과 아래 표에 있는 도구가 하나 이상 필요합니다. 프로젝트 폴더에서 다음 명령을 실행합니다.

```sh
npx bstack-cli
```

방향키로 Core 또는 Full을 고른 뒤 Enter를 누릅니다. 다음 화면에서는 스페이스바로 플랫폼을 선택하고 Enter로 확정합니다. 산출물 경로를 입력하거나 Enter를 눌러 기본값인 `_bstack-output/`을 사용합니다.

![iTerm에서 패키지 선택부터 Bstack 설치 완료까지](https://raw.githubusercontent.com/yeomin4242/Bstack/main/docs/installation.gif)

설치가 끝나면 같은 프로젝트에서 새 세션을 열고 Bstack 스킬을 실행합니다.

| 도구 | 시작 방법 |
| --- | --- |
| Codex | `$bstack` |
| Claude Code | `/bstack` |
| Grok Build 데스크톱 (구 Cursor) | `/bstack` |
| Google Antigravity CLI (`agy`) | `/skills`로 확인한 뒤 `/bstack` |
| Gemini CLI | `bstack` 스킬을 사용해 달라고 요청 |

처음에는 “승인된 티켓의 구현 계획을 작성하고, 저장한 뒤 멈춰줘”처럼 요청해 보세요. 구현을 시작할 때는 `bstack-build` 스킬을 별도로 호출합니다. PRD 초안만 필요하다면 `bstack-prd`로 바로 시작할 수 있습니다.

작업에 맞는 스킬과 예제 요청은 [사용 가이드](https://github.com/yeomin4242/Bstack/blob/main/docs/usage.ko.md), 단계별 순서와 분기 조건은 [작업별 흐름도](https://github.com/yeomin4242/Bstack/blob/main/docs/usage.ko.md#작업별-흐름도)에서 확인할 수 있습니다.

`bstack`으로 구현 계획을 쓰고 `bstack-build`로 실행합니다. 현재 세션이 Poteto 모드에서 구현 범위를 정해 `bstack-poteto` 하위 에이전트에 맡기고 결과를 검증합니다. [도구별 Poteto 사용법](https://github.com/yeomin4242/Bstack/blob/main/docs/installation.md#poteto-모드와-구현-위임)

## Core와 Full

| 패키지 | 구성 |
| --- | --- |
| **Core** · 스킬 18개 | Reframe(전문 용어 재정의), 브레인스토밍/Forge, Deep Recon/Distill 조사, Brief·PRD·UX·Architecture, Brownfield 그릴링/Wayfinder, Sofia 통합 티켓·회고, 코드 탐색(`how`/`why`/`impact`/`walkthrough`), 코드 설계, Poteto 구현/`TEST`/simplify, BMAD v7.3 코드·문서 리뷰, 검증, Babysit, Ship, 가드레일 경화. [Core 스킬 목록](https://github.com/yeomin4242/Bstack/blob/main/release/core/CATALOG.md) |
| **Full** · 스킬 24개 | Core 전체에 Party, Interrogate, Arena, Swarm, Formal 검증, BMAD v7.3 Human-calibrated Eval 추가. [Full 스킬 목록](https://github.com/yeomin4242/Bstack/blob/main/release/full/CATALOG.md) |

Full의 일부 스킬은 작업을 다른 에이전트에 위임하거나 검증 도구를 실행할 수 있어야 합니다. [변경 기록 및 ZIP 다운로드](https://github.com/yeomin4242/Bstack/blob/main/release/CHANGELOG.md) · [도구별 검증 결과](https://github.com/yeomin4242/Bstack/blob/main/release/core/HOST_EXECUTION_STATUS.md)

## 기존 설치 업데이트 · 전역 설치 · 제거

프로젝트 폴더에서 기존 설치를 업데이트하려면 아래 명령을 실행합니다.

```sh
npx bstack-cli@latest install --yes
```

단일 프로젝트가 아니라 사용자 전역(`$HOME`)에 설치·업데이트·상태 확인·제거하려면 `--global`(`-g`)을 붙입니다.

```sh
npx bstack-cli@latest install --global --variant full --tools codex,claude-code,antigravity,gemini --yes
npx bstack-cli@latest status --global
npx bstack-cli@latest uninstall --global
```

기존 Core·Full 선택, 플랫폼, 산출물 경로, 프로젝트 문서를 유지합니다. Bstack이 관리하는 파일을 직접 수정했다면 `install`과 `uninstall` 모두 해당 경로를 표시하고 변경 전에 멈춥니다(의도적으로 덮어쓰거나 삭제할 때만 `--force` 사용). 업데이트한 뒤에는 코딩 도구에서 새 세션을 여세요.

## 프로젝트 설정

설치기는 `.bstack/`에 설정을 저장하고, 선택한 도구가 읽을 수 있는 위치에 스킬을 등록합니다. 새 산출물을 `docs/`에 저장하려면 다음 명령으로 경로를 바꿉니다.

```sh
npx bstack-cli config --output-folder docs
npx bstack-cli status
```

설정은 `.bstack/config.json`에 저장됩니다(linked Git worktree에 로컬 설정이 없으면 메인 체크아웃의 `.bstack/config.json`을 자동 상속합니다). 기존 산출물은 원래 위치에서 이어서 쓰고, 티켓에 연결된 계획과 결과 파일(`*-result.md`)은 해당 티켓 옆에 저장합니다.

자동 설치, 설치 후 폴더 구조, ZIP 설치 방법은 [설치 안내](https://github.com/yeomin4242/Bstack/blob/main/docs/installation.md)에서 확인할 수 있습니다.

## 출처와 라이선스

Bstack은 BMAD-METHOD(`v7.3.0`)의 기획·티켓·리뷰 프롬프트, pstack의 엔지니어링·Reframe 프롬프트, mattpocock/skills의 Brownfield 그릴링·웨이파인더 프롬프트를 번들·연결해 만든 독립 프로젝트입니다. [BMAD-METHOD (`v7.3.0`)](https://github.com/bmad-code-org/BMAD-METHOD/tree/8ab4695d53138a554fb473030fd11cfb47c6dafc) · [pstack](https://github.com/cursor/plugins/tree/af458a9b16b38f5777f6961c27cd628910380dfa/pstack) · [mattpocock/skills](https://github.com/mattpocock/skills/tree/6634aff3416b6cd9cc6ac825ab68349096ff35eb)

Bstack에서 작성한 코드와 문서는 [MIT 라이선스](https://github.com/yeomin4242/Bstack/blob/main/LICENSE)로 공개합니다. 원본 프로젝트의 저작권자, 참조 커밋, 라이선스 전문은 [제3자 고지](https://github.com/yeomin4242/Bstack/blob/main/THIRD_PARTY_NOTICES.md)에 있습니다.
