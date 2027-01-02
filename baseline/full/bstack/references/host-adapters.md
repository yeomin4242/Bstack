# Host-native plugin loading — Bstack

Bstack은 프로젝트 파일을 수정하는 설치 프로그램 없이 **호스트의 플러그인 로더**를 사용합니다. 자세한 로컬 배포 결정과 절차는 [DISTRIBUTION.md](../DISTRIBUTION.md)를 참고하세요.

| Host | Manifest | 기대되는 구성 | 실제 검증 |
|---|---|---|---|
| Grok Build | `.cursor-plugin/plugin.json` | Skill 18/24개, Poteto·Matt을 포함한 에이전트 7개 | `NOT RUN` |
| Claude Code | `.claude-plugin/plugin.json` | 이름공간 Skill, Poteto·Matt을 포함한 에이전트 7개 | `PASS` (CLI Full 24 라이브 E2E; [현황](../HOST_EXECUTION_STATUS.md)) |
| Codex | `.codex-plugin/plugin.json` | 호환 Skill 플러그인; 프로젝트 CLI 설치 시 7역할(`.codex/agents/`) 등록 | `PASS` (CLI Full 24 라이브 E2E; [현황](../HOST_EXECUTION_STATUS.md)) |

- 프로젝트 설치 CLI는 선택한 호스트에 `bstack-poteto`, `bstack-matt`(Brownfield Navigator), 그리고 다섯 기획 역할(`bstack-analyst`, `bstack-product-manager`, `bstack-architect`, `bstack-ux-designer`, `bstack-product-owner`)을 각 페르소나 설명과 함께 등록합니다. Build는 구현을 Poteto에 맡기고, Full의 Party는 전체 역할 후보군과 번호가 붙은 선택지 후보안(`Option A/B/C...`)을 명시한 뒤 관련 역할에 읽기 전용 의견을 요청합니다. 호스트에 `bstack-*` 네이티브 역할이 등록되어 있지 않으면 일반 읽기 전용 하위 에이전트(`fallback-worker`)에 `agents/<role>.md` 프로필을 전달하고, 하위 에이전트 호출 자체가 불가능하면 `SIMULATED (session mode)`로 명시해 역할·후보안이 누락되지 않게 합니다.
- Core/Full은 식별자 `bstack`을 공유하므로 같은 사용 범위에 동시에 로드하지 않습니다. 옛 Wrapper와 중복 플러그인의 실제 소유권을 확인해 수동 정리합니다.
- Markdown 지침은 OS 권한·Git branch protection을 강제하지 않습니다. 사용자의 승인과 실제 호스트 권한을 따라야 합니다.
- 호스트 동작은 **파일이 있다는 사실**만으로 PASS가 아닙니다. [HOST_CHECKLIST.md](../HOST_CHECKLIST.md)와 [E2E_TICKET_ACCEPTANCE.md](../E2E_TICKET_ACCEPTANCE.md)를 실제 실행해 [HOST_EXECUTION_STATUS.md](../HOST_EXECUTION_STATUS.md)에 증거를 기록합니다.

호스트별 상세 절차: [Grok Build](../adapters/cursor/README.md) · [Claude Code](../adapters/claude-code/README.md) · [Codex](../adapters/codex/README.md).
