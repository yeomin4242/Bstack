# Bstack 0.1.0 릴리스 검증 리포트

Bstack `0.1.0`의 패키지 무결성, 100% instruction-only 준수, 5개 플랫폼 CLI 설치·업그레이드·상속·제거, 업스트림 프롬프트 위생, `evals/` 커버리지 자동 검증 결과입니다.
(`0.0.1` 초기 Codex 파일럿 역사 기록은 [FINAL_VALIDATION.md](FINAL_VALIDATION.md)에 보존되어 있으며, 라이브 모델/호스트 추가 확인 항목은 [OPEN_ISSUES.md](OPEN_ISSUES.md)에 정리했습니다.)

## 1. 패키지 인벤토리 & 무결성 (`verify_release.py --zip`)

| 변형 | 총 파일 | Markdown | 스킬 | 에이전트 | 플레이북 | 원칙 | 워크플로 | 참조 | 상대 링크 | 판정 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| **Core (`0.1.0`)** | 153 | 145 | 18 | 7 | 23 | 24 | 17 | 16 | 298 | **PASS** |
| **Full (`0.1.0`)** | 159 | 151 | 24 | 7 | 23 | 24 | 17 | 16 | 317 | **PASS** |

- **Instruction-only 검증:** `release/core/` 및 `release/full/` 내 실행 파일/스크립트(`.py`, `.sh`, `.js`, `.mjs`, `.ts`, 실행 비트 `+x`, 심볼릭 링크) **0건**.
- **초경량 0-dep CLI 검증:** `package.json` `dependencies` **없음(0)**, `bstack-cli-0.1.0.tgz` `360.3 kB` (334 files, `evals/` 제외).
- **상시 로딩 프론트매터:** Full 24개 스킬 `description` 합계 `5,808 chars (~1,450 tokens)`.
- **업스트림 프롬프트 위생:** 미해결 Jinja(`{{`, `{%`) **0건**, BMAD/pstack 미설치 스크립트·Cursor 전용 슬러그·구버전 `progress.py`/`**tdd** skill` 누수 **0건**, `bstack-party` 필수 블록 5종 통과.

## 2. CLI 자동 검증 (`verify_release.py`)

| 검증 항목 | 결과 |
|---|---|
| 5개 플랫폼 프로젝트 설치 (`codex`, `claude-code`, `cursor`, `antigravity`, `gemini`) | **PASS** |
| `0.0.8 (40 skills) → 0.1.0 (24 skills)` 업그레이드 퇴역 스킬 제거 + 빈 디렉터리 정리(`pruneEmptyDirs`) | **PASS** |
| Linked Git worktree `.bstack/config.json` 및 `.bstack/custom/` 상속 | **PASS** |
| Poly-repo `git config bstack.workspace` 상속 + `.bstack/custom/` 보존 및 `status` 카운트 표시 | **PASS** |
| `--global` 격리 `HOME` 설치·상태 확인 + `uninstall` 안전 제거 | **PASS** |
| 설치된 프로젝트 내 상대 Markdown 링크 검증 | **PASS** (542 links) |

## 3. Evals 정합성 (`evals/`)

| 항목 | 수치 | 판정 |
|---|---|---|
| `evals/trigger-matrix.json` 쿼리 수 | 38개 (부정 `null` 케이스 포함) | **PASS** |
| Full 스킬 커버리지 | 24 / 24 (100%) | **PASS** |
| `evals/invariants/cases.json` 핵심 불변식 | 8개 | **PASS** |

## 4. 배포 자산 및 SHA-256 체크섬

`release/` 디렉터리에서 `shasum -a 256 -c CHECKSUMS_0.1.0.txt`로 검증할 수 있습니다.

| 파일 | SHA-256 |
|---|---|
| [bstack-cli-0.1.0.tgz](bstack-cli-0.1.0.tgz) | `cef2af321d72bf7fa9d3465d10066276ec18559a5f10abf0b625e90db7e82c0b` |
| [bstack-core-0.1.0.zip](bstack-core-0.1.0.zip) | `4633f83dfdab2b86231258199c9edda553711df3d6eb2d1f7e86d982dbb3656c` |
| [bstack-full-0.1.0.zip](bstack-full-0.1.0.zip) | `70d9f6057a8bc094af816892a9806c0427fc4ba2f0f0855fe3739c18c213e57d` |

## 5. 고정 업스트림 리비전

- **BMAD-METHOD:** `v7.3.0` (`8ab4695d53138a554fb473030fd11cfb47c6dafc`)
- **pstack:** `af458a9b16b38f5777f6961c27cd628910380dfa`
- **mattpocock/skills:** `558baad362af1352fb24c7998d758ba15ed8d581`
