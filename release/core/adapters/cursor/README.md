# Grok Build 데스크톱 (구 Cursor) — Bstack 로컬 플러그인

1. Core 30 또는 Full 38 **하나만** 압축 해제하고 `bstack/` 전체를 `~/.cursor/plugins/local/bstack/`에 **실제 디렉터리로 복사**합니다. 외부 경로를 가리키는 심볼릭 링크는 앱이 무시할 수 있습니다.
2. Grok Build 데스크톱을 재시작하거나 `Developer: Reload Window`를 수행합니다. Enterprise 정책상 로컬 플러그인 가져오기가 비활성화된 환경이면 먼저 관리자의 허용이 필요합니다.
3. Customize에서 Bstack 플러그인, 해당 변형의 Skill **30개 또는 38개**, Poteto를 포함한 네이티브 에이전트 **6개**가 나타나는지 확인합니다.
4. `bstack-prd` 직접 호출은 John의 PRD 단계에서 종료하는지, `/bstack` 다단계 요청은 실제 문서와 승인을 존중하는지 시험합니다. [수동 호스트 체크리스트](../../HOST_CHECKLIST.md)와 [Ticket E2E 시험](../../E2E_TICKET_ACCEPTANCE.md)에서 관찰 결과를 기록합니다.
5. 옛 Bstack Wrapper 또는 Marketplace에서 설치한 **동명 플러그인**이 켜져 있으면 중복될 수 있으므로 하나만 남깁니다. 사용자 소유 파일을 플러그인이 자동 제거하지 않습니다.

공개 Marketplace 제출은 이 ZIP의 범위에 포함되지 않습니다. 향후 로컬 실사용 검증 후 공개 Git 저장소 링크로 심사를 신청할 수 있습니다. 단일 플러그인은 `.cursor-plugin/plugin.json`을 사용하며, `.cursor-plugin/marketplace.json`은 여러 플러그인을 묶는 저장소에 해당합니다.

**이 패키지는 실행 테스트를 마쳤다고 주장하지 않습니다.** 설치된 호스트의 실제 관찰 결과만 PASS로 표시하세요.

[공식 플러그인 안내](https://docs.grok.com/build/agents-window/plugins) · [Manifest 형식](https://docs.grok.com/build/agents-window/reference/plugins)
