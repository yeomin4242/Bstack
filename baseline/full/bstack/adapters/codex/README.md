# Codex — Bstack 로컬 플러그인

Codex는 지침형 Skill을 지원하며, 현재 Bstack은 기존에 지원되는 **`.codex-plugin/plugin.json` 호환 형식**을 유지합니다. 다른 두 호스트의 네이티브 Agent 기능과 동일한 동작을 보장하지 않습니다.

1. Core 30 또는 Full 38 중 **하나의 플러그인 디렉터리 전체**를 선택합니다.
2. Codex 로컬 Marketplace 방식을 사용할 때에는 테스트 프로젝트 루트의 `plugins/bstack/`에 폴더 전체를 복사합니다. `DISTRIBUTION.md`의 JSON 예시를 참고해 프로젝트 루트 `.agents/plugins/marketplace.json`에 로컬 항목을 추가합니다. 사용자 개인 Marketplace도 가능하며 위치·UI는 제품 버전을 확인합니다.
3. Codex의 Plugins Directory 또는 호스트가 지원하는 로컬 플러그인 설치 흐름으로 `bstack`을 활성화합니다. 새 채팅에서 해당 변형의 Skill **30/38개**가 노출되는지 확인합니다.
4. `$bstack-build` 등의 호스트 지원 Skill 호출을 시험합니다. Poteto의 `agents/poteto.md`는 상위 작업 Owner의 **역할 지침**이지 별도의 네이티브 하위 Agent 자동 등록을 보증하지 않습니다.
5. [호스트 체크리스트](../../HOST_CHECKLIST.md)와 [Ticket E2E 시험](../../E2E_TICKET_ACCEPTANCE.md)을 실제 작업 환경에서 수행하고 증거를 남깁니다.

유저 폴더나 Git 저장소에 플러그인을 **자동으로 설치·변경하는 코드**는 포함되지 않습니다. 공개 Directory 제출·승인은 로컬 개발 패키지와 별개입니다.

공식 문서: https://developers.openai.com/plugins/build/plugins · https://developers.openai.com/plugins/deploy/connect-chatgpt
