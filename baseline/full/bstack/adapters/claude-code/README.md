# Claude Code — Bstack 로컬 플러그인

1. Core 18 또는 Full 24 중 **하나만** 선택해 `bstack/` 전체를 유지합니다. `.claude-plugin/plugin.json`, `skills/` 및 `agents/`는 플러그인 루트에 함께 있어야 합니다.
2. 실제 Claude Code CLI가 설치된 터미널에서 `claude plugin validate ./bstack`을 실행해 Manifest/컴포넌트 형식을 확인합니다. 그다음 `claude --plugin-dir ./bstack`으로 로컬 플러그인을 읽는 세션을 시작합니다.
3. 실제 Skill 이름공간 호출을 시험합니다: `/bstack:bstack-prd`, `/bstack:bstack-build`, `/bstack:bstack-ship`, `/bstack:bstack`. 직접 Skill과 다단계 요청의 다른 종료 조건을 확인합니다.
4. 에이전트 선택 목록에서 Poteto·Matt을 포함한 일곱 개 역할을 확인합니다. 플러그인에서는 `bstack:poteto`, 프로젝트 CLI 설치에서는 `bstack-poteto`가 에이전트 이름입니다.
5. [호스트 체크리스트](../../HOST_CHECKLIST.md)와 [Sofia→Poteto 시험](../../E2E_TICKET_ACCEPTANCE.md)을 실행하고 검증 증거를 직접 기록합니다. CLI의 구체적인 사용 가능 여부·권한 제한을 보고 `BLOCKED`와 `FAIL`을 구분합니다.

로컬 세션 시험이 충분히 검증되기 전에는 공개 `.claude-plugin/marketplace.json` 카탈로그를 만들어 배포하지 않습니다. 별도 런타임이나 설치 프로그램은 필요 없습니다.

공식 문서: https://code.claude.com/docs/en/plugins/create · https://code.claude.com/docs/en/plugins/manifest-reference
