# Bstack 배포 정책 — 0.0.3

**로컬 개발과 팀 공유용 배포입니다.** Core 30 또는 Full 38 중 하나를 고릅니다. 별도 `bstack` CLI로 프로젝트에 플랫폼별 Skill을 설치하거나 ZIP을 호스트 플러그인으로 등록할 수 있습니다. 공개 Marketplace 제출이나 자동 설치를 이 릴리스의 완료 조건으로 주장하지 않습니다.

## 결정된 범위

- 플러그인 ZIP은 **지침 파일과 호스트 설정**을 제공합니다. CLI 설치는 `npx --yes bstack-cli install --variant core --tools codex,claude-code,cursor --yes`로 시작합니다. CLI 배포 파일은 ZIP과 별도로 받습니다.
- 세 호스트의 기존 로컬 플러그인 기능을 사용합니다. **각 호스트에서 실제로 불러오기 전까지 상태는 `NOT RUN`**입니다.
- Grok Build 데스크톱과 Claude Code 플러그인은 Poteto 구현 하위 에이전트를 포함한 여섯 역할을 등록합니다. 프로젝트 CLI 설치는 Codex에도 여섯 역할을 `.codex/agents/`에 등록합니다.
- Core와 Full은 플러그인 식별자 `bstack`을 공유합니다. 같은 호스트의 같은 범위에 둘 다 설치하지 않습니다.
- 옛 `.cursor/skills`, `.agents/skills`, `.claude/skills` 등의 중복 Bstack Wrapper는 **사용자가 소유권 확인 후** 정리합니다. 플러그인은 사용자 파일을 자동으로 삭제하지 않습니다.

## 호스트별 로컬 시험

| 호스트 | 진입 설정 | 시험 방법 | 확인할 실제 결과 |
|---|---|---|---|
| Grok Build 데스크톱 (구 Cursor) | `.cursor-plugin/plugin.json` | 플러그인 폴더를 `~/.cursor/plugins/local/bstack/` 아래에 두고 앱 재시작 또는 Reload Window | Customize에서 30/38 Skill 및 Poteto를 포함한 에이전트 6개 |
| Claude Code | `.claude-plugin/plugin.json` | `claude plugin validate ./bstack`; `claude --plugin-dir ./bstack` | 이름공간 명령 `/bstack:bstack-prd` 및 Agent 등록 |
| Codex | `.codex-plugin/plugin.json` | 앱/CLI가 지원하는 로컬 Marketplace에 플러그인 폴더 등록 | 30/38 Skill 탐색 및 Poteto Skill 호출 |

Grok Build 데스크톱은 외부 경로를 가리키는 심볼릭 링크를 로컬 플러그인으로 읽지 않을 수 있습니다. 폴더를 실제로 복사하고, 같은 이름의 Marketplace 플러그인이 같이 켜져 있으면 별도 복사본으로 중복 로딩될 수 있으므로 하나만 사용합니다.

Codex의 **프로젝트 로컬 Marketplace** 예시: 프로젝트 루트에 `plugins/bstack/` 폴더 전체를 두고 `.agents/plugins/marketplace.json`에 아래 카탈로그를 둡니다. `source.path`는 Marketplace가 바라보는 **프로젝트 루트 기준 경로**입니다. 실제 설치·활성화는 Codex UI/CLI의 지원 흐름에서 진행합니다. 이 JSON은 안내 예시이며 Bstack ZIP 내부에 설치되는 파일이 아닙니다.

```json
{
  "name": "local-repo",
  "plugins": [
    {
      "name": "bstack",
      "source": { "source": "local", "path": "./plugins/bstack" },
      "policy": { "installation": "AVAILABLE", "authentication": "ON_INSTALL" },
      "category": "Productivity"
    }
  ]
}
```

## Marketplace와의 경계

- **Grok Build 공개 Marketplace:** 실제 로컬 실행 테스트를 통과한 뒤 공개 Git 저장소 링크로 심사를 신청할 수 있습니다. 한 플러그인 저장소에는 `.cursor-plugin/plugin.json`만으로 충분하며, `.cursor-plugin/marketplace.json`은 여러 플러그인을 모은 저장소에 사용하는 형식입니다.
- **Claude Code Marketplace:** 별도 `.claude-plugin/marketplace.json` 카탈로그 등록/공개가 필요한 배포 단계입니다. 이번 ZIP에는 포함하지 않습니다.
- **Codex/ChatGPT 공개 Directory:** 로컬 플러그인과 별도의 제출·심사 경로입니다. 이 패키지에는 기존에 지원되는 `.codex-plugin/plugin.json` 호환 형식을 유지하며, 공개 배포에 필요한 게시자 정보·라이선스·심사 요건은 이후 실제 게시 단계에서 확인해야 합니다.
- `plugin.json` 이름의 **루트 portable Manifest**를 추가하지 않았습니다. Grok Build 전용 네이티브 Agent 선언을 잃지 않도록 각 호스트의 기존 Manifest를 유지합니다. 단일 Open Standard로 합치는 것은 별도 호환성 검증 이후의 변경입니다.

## 릴리스 승인 조건

1. [호스트 체크리스트](HOST_CHECKLIST.md)의 필수 케이스 표를 적용합니다. 파일럿은 한 호스트·변형에서, 배포 승인은 지원한다고 표시하는 모든 호스트·변형 및 기능에서 실제 증거가 필요합니다.
2. [E2E_TICKET_ACCEPTANCE.md](E2E_TICKET_ACCEPTANCE.md)의 Sofia → Poteto 체인을 실제 작은 Git 테스트 저장소에서 수행합니다. 가상 예제의 문서가 존재한다는 사실만으로 성공 처리하지 않습니다.
3. 미실행은 `NOT RUN`, 필수 전제가 없어 시험이 멈추면 `BLOCKED`로 기록합니다. Shipping을 지원 범위에 넣으면 H9 실제 병합 성공과 H30 병합 차단을 각각 통과해야 합니다. [호스트 실행 현황](HOST_EXECUTION_STATUS.md)에서 실제 결과를 확인합니다.

## 검토 근거

- Grok Build 플러그인: https://docs.grok.com/build/agents-window/plugins
- Grok Build Manifest: https://docs.grok.com/build/agents-window/reference/plugins
- Claude Code 플러그인 만들기: https://code.claude.com/docs/en/plugins/create
- Claude Code Manifest: https://code.claude.com/docs/en/plugins/manifest-reference
- OpenAI 플러그인 패키징·로컬 Marketplace: https://developers.openai.com/plugins/build/plugins

**검증 상태:** Manifest와 파일 구조는 정적으로 검사할 수 있습니다. 이 안내의 정확성이 실제 호스트 설치 성공을 의미하지는 않습니다.
