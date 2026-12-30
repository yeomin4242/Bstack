# Bstack `0.1.0` — 슬림 올인원 지침 전용 에이전트 스킬 플러그인

Bstack은 **BMAD v7.3** 기획·티켓·Deep Recon/Distill·재작성된 코드 리뷰, **Matt** 브라운필드 의사결정 그릴링/Wayfinder, 그리고 **pstack** Poteto 엔지니어링·Reframe·검증·Shipping을 외부 런타임(`uv`/Python) 없이 5개 코딩 툴에서 바로 쓸 수 있도록 통합한 플러그인입니다.

**Core 18 스킬**과 **Full 24 스킬**(고급 6개 추가: `party`, `interrogate`, `arena`, `swarm`, `formal`, `eval`) 두 변형을 제공합니다. 같은 `bstack` 플러그인 이름으로 한 변형만 설치하세요. 두 변형 모두 7개 역할 프로필, 23개 엔지니어링 플레이북, 24개 원칙, 온디맨드 공유 워크플로(`facilitate.md`, `code-review-protocols.md`, `build-evidence.md`, `wayfinder.md` 등)를 포함합니다.

- **업그레이드:** 기존 `0.0.8`(40스킬)에서 `npx bstack-cli@latest install --yes`로 업데이트하면 퇴역한 18개 스킬 폴더가 자동 정리되고 새 18/24 스킬 구성으로 전환됩니다. 구 스킬 대응표는 [UPGRADE_FROM_LEGACY.md](UPGRADE_FROM_LEGACY.md)를 참고하세요.
- **Worktree 설정 상속:** linked Git worktree에서 로컬 `.bstack/config.json`이 없으면 메인 체크아웃의 `.bstack/config.json`을 자동 상속합니다.
- **상세 문서:** [CATALOG.md](CATALOG.md) · [FINAL_WORKFLOW.md](FINAL_WORKFLOW.md) · [HOST_CHECKLIST.md](HOST_CHECKLIST.md) · [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)
