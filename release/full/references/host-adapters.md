# Host-native plugin loading — Bstack

Bstack은 프로젝트 파일을 수정하는 설치 프로그램 없이 **호스트의 플러그인 로더**를 사용합니다. 자세한 로컬 배포 결정과 절차는 [DISTRIBUTION.md](../DISTRIBUTION.md)를 참고하세요.

| Host | Manifest | 기대되는 구성 | 실제 검증 |
|---|---|---|---|
| Cursor | `.cursor-plugin/plugin.json` | Skill 30/38개, BMAD 네이티브 하위 Agent 5개; Poteto는 Skill에서 최상위 Owner 활성화 | `NOT RUN` |
| Claude Code | `.claude-plugin/plugin.json` | 이름공간 Skill, BMAD 네이티브 하위 Agent 5개 | `NOT RUN` |
| Codex | `.codex-plugin/plugin.json` | 호환 Skill 플러그인; 네이티브 BMAD 하위 Agent 동등성은 주장하지 않음 | `NOT RUN` |

- Poteto는 **여섯 번째 역할**이지만 네이티브 하위 Agent 정의를 추가 설치하지 않습니다. 실제 Worker 실행은 호스트 기능에 의존합니다.
- Core/Full은 식별자 `bstack`을 공유하므로 같은 사용 범위에 동시에 로드하지 않습니다. 옛 Wrapper와 중복 플러그인의 실제 소유권을 확인해 수동 정리합니다.
- Markdown 지침은 OS 권한·Git branch protection을 강제하지 않습니다. 사용자의 승인과 실제 호스트 권한을 따라야 합니다.
- 호스트 동작은 **파일이 있다는 사실**만으로 PASS가 아닙니다. [HOST_CHECKLIST.md](../HOST_CHECKLIST.md)와 [E2E_TICKET_ACCEPTANCE.md](../E2E_TICKET_ACCEPTANCE.md)를 실제 실행해 [HOST_EXECUTION_STATUS.md](../HOST_EXECUTION_STATUS.md)에 증거를 기록합니다.

호스트별 상세 절차: [Cursor](../adapters/cursor/README.md) · [Claude Code](../adapters/claude-code/README.md) · [Codex](../adapters/codex/README.md).
