# Bstack

[English](https://github.com/yeomin4242/Bstack/blob/main/README.md)

Bstack은 **BMAD-METHOD**, **pstack**, **mattpocock/skills**에서 영감을 받아 만든 AI 코딩 도구용 **instruction-only**(별도 서버·DB·훅·실행 런타임 없이 순수 Markdown 스킬·프롬프트만으로 동작) 스킬 툴킷입니다. 아이디어 정리부터 요구사항·티켓 분할, 코드 구현·검증, 리뷰·PR 병합까지 개발의 전 과정을 하나의 흐름으로 연결하며, 모든 산출물을 저장소에 남겨 새 세션에서도 맥락을 이어갈 수 있습니다.

![Bstack 실행 흐름](https://raw.githubusercontent.com/yeomin4242/Bstack/main/docs/workflow-overview.png)

## 빠른 시작

**Node.js 22 이상**이 필요합니다. 프로젝트 루트에서 실행하세요.

```sh
npx bstack-cli
```

**[Core(18)](https://github.com/yeomin4242/Bstack/blob/main/release/core/CATALOG.md)** 또는 **[Full(24)](https://github.com/yeomin4242/Bstack/blob/main/release/full/CATALOG.md)**와 사용할 코딩 도구를 선택한 뒤, 같은 프로젝트에서 **새 세션**을 여세요.

| 도구 | 시작 |
| --- | --- |
| Codex | `$bstack` |
| Claude Code | `/bstack` |
| Grok Build 데스크톱 (구 Cursor) | `/bstack` |
| Google Antigravity CLI (`agy`) | `/skills` → `/bstack` |
| Gemini CLI | `bstack` 스킬 사용 요청 |

**`bstack` 하나로 충분합니다:** 18개·24개 스킬 이름을 외울 필요 없이 `bstack`(`/bstack` 또는 `$bstack`)으로 원하는 작업을 말하면 됩니다. 상황에 맞는 역할과 단계를 자동으로 연결해 주며, 필요할 때만 `bstack-build` 같은 개별 스킬을 직접 호출하면 됩니다.

## 자주 쓰는 명령

```sh
npx bstack-cli@latest install --yes              # 프로젝트 설치 업데이트
npx bstack-cli@latest install --global --yes     # 전역($HOME) 설치·업데이트
npx bstack-cli config --output-folder docs       # 산출물 폴더 변경 (기본: _bstack-output/)
```

## 문서

- [사용 가이드](https://github.com/yeomin4242/Bstack/blob/main/docs/usage.ko.md) — 프롬프트 레시피, 스킬 치트시트, FAQ
- [작업별 흐름도](https://github.com/yeomin4242/Bstack/blob/main/docs/usage.ko.md#전체-흐름-24개-스킬) — [기획·계획](https://github.com/yeomin4242/Bstack/blob/main/docs/workflows/planning.ko.md) · [구현·검증](https://github.com/yeomin4242/Bstack/blob/main/docs/workflows/build.ko.md) · [PR 처리](https://github.com/yeomin4242/Bstack/blob/main/docs/workflows/pull-request.ko.md) · [티켓 완료](https://github.com/yeomin4242/Bstack/blob/main/docs/workflows/ticket-completion.ko.md)
- [설치 가이드](https://github.com/yeomin4242/Bstack/blob/main/docs/installation.ko.md) — 전역/오프라인/ZIP 설치, 플랫폼별 경로, `.bstack/` 구조
- [변경 기록 및 ZIP](https://github.com/yeomin4242/Bstack/blob/main/release/CHANGELOG.md) · [도구별 검증 결과](https://github.com/yeomin4242/Bstack/blob/main/release/core/HOST_EXECUTION_STATUS.md)

## 라이선스 및 출처

[BMAD-METHOD](https://github.com/bmad-code-org/BMAD-METHOD/tree/8ab4695d53138a554fb473030fd11cfb47c6dafc), [pstack](https://github.com/cursor/plugins/tree/af458a9b16b38f5777f6961c27cd628910380dfa/pstack), [mattpocock/skills](https://github.com/mattpocock/skills/tree/6634aff3416b6cd9cc6ac825ab68349096ff35eb)의 워크플로를 번들·적응했습니다. [MIT 라이선스](https://github.com/yeomin4242/Bstack/blob/main/LICENSE) ([제3자 고지](https://github.com/yeomin4242/Bstack/blob/main/THIRD_PARTY_NOTICES.md)).
