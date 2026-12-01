# Codex — Bstack 로컬 플러그인

Codex는 지침형 Skill을 지원하며, 현재 Bstack은 기존에 지원되는 **`.codex-plugin/plugin.json` 호환 형식**을 유지합니다. 다른 두 호스트의 네이티브 Agent 기능과 동일한 동작을 보장하지 않습니다.

1. Core 30 또는 Full 38 중 **하나의 플러그인 디렉터리 전체**를 선택합니다.
2. Codex 로컬 Marketplace 방식을 사용할 때에는 테스트 프로젝트 루트의 `plugins/bstack/`에 폴더 전체를 복사합니다. `DISTRIBUTION.md`의 JSON 예시를 참고해 프로젝트 루트 `.agents/plugins/marketplace.json`에 로컬 항목을 추가합니다. 사용자 개인 Marketplace도 가능하며 위치·UI는 제품 버전을 확인합니다.
3. Codex의 플러그인 관리 기능에서 로컬 Marketplace와 `bstack`을 등록합니다. Codex CLI를 사용할 경우 `codex plugin marketplace add <marketplace-root>`와 `codex plugin add bstack@<marketplace-name>`을 사용할 수 있습니다. 해당 변형의 활성 Skill이 **30/38개**인지 확인합니다.
4. Codex의 Skill 선택에서 `bstack:bstack-prd`, `bstack:bstack`, `bstack:bstack-build` 등 이름공간이 붙은 항목을 사용합니다. 프로젝트 CLI 설치는 `.codex/agents/`에 여섯 역할을 등록합니다. Build는 `bstack-poteto`에 구현을 맡기고, Full의 Party는 관련 역할에 의견을 요청합니다.
5. [호스트 체크리스트](../../HOST_CHECKLIST.md)와 [Ticket E2E 시험](../../E2E_TICKET_ACCEPTANCE.md)을 실제 작업 환경에서 수행하고 증거를 남깁니다.

## 같은 버전의 로컬 갱신

같은 버전의 아카이브를 다시 배포했다면 등록한 Marketplace의 소스 디렉터리를 교체한 뒤 `codex plugin add bstack@<marketplace-name>`을 다시 실행합니다. 앱에 포함된 Codex CLI 0.171.0-alpha.13.2에서 소스 교체 직후에는 기존 설치본이 남았고, 이 명령으로 두 변형 모두 최신 Skill이 로드됐습니다. 새 세션에서 `bstack:bstack-build`에 계획만 요청하면 `bstack:bstack`을 안내하고 파일 변경 없이 끝나는지 확인할 수 있습니다.

유저 폴더나 Git 저장소에 플러그인을 **자동으로 설치·변경하는 코드**는 포함되지 않습니다. 공개 Directory 제출·승인은 로컬 개발 패키지와 별개입니다.

공식 문서: https://developers.openai.com/plugins/build/plugins · https://developers.openai.com/plugins/deploy/connect-chatgpt
