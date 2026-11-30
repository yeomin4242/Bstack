# 티켓 상태 확인과 완료 처리

[English](ticket-completion.md) · [사용 가이드](../usage.ko.md)

`bstack-tickets`에 티켓 파일의 경로와 번호를 전달합니다. 완료를 기록할 때는 티켓의 인수 조건을 실행한 결과와 권한 있는 승인이 필요합니다.

```mermaid
flowchart TD
    accTitle: 티켓의 상태를 확인하거나 완료 결정을 기록하기
    accDescr: 티켓과 계획, PR 상태를 읽습니다. 인수 근거와 권한 있는 승인이 확인되면 지정된 곳에 완료 결정을 기록합니다.
    Board([bstack-tickets에 티켓 경로와 ID 전달]) --> Read["티켓, 계획, 확인 가능한 PR 상태 조회"]
    Read --> Action{어떤 작업을 하나요?}
    Action -->|조회| Report([상태와 확인한 출처 보고])
    Action -->|완료 기록| Source{완료 판단의 출처가 정해졌나요?}
    Source -->|아니요| Conflict([충돌하는 출처를 알리고 판단 보류])
    Source -->|네| Accepted{권한 있는 승인과 인수 근거가 있나요?}
    Accepted -->|아니요| Pending([누락된 승인이나 근거 보고])
    Accepted -->|네| Record["프로젝트에서 정한 곳에 완료 결정 기록"]
    Record --> Done([티켓 상태를 done으로 보고])
```

## 상태별로 확인할 곳

| 상태 | 확인할 곳 |
| --- | --- |
| 구현 `built` | 티켓의 구현 계획과 실제 검증 결과 |
| PR `merged` | Git 호스팅 서비스에서 조회한 PR 상태 |
| 티켓 `done` | 프로젝트가 정한 곳에 남긴 인수 승인 |

트래커가 없다면 Epic 작업의 완료 결정은 해당 Epic의 `.memlog.md`에, 독립 작업은 티켓 자체의 결정 기록에 남깁니다. 트래커와 로컬 기록이 다르고 어느 쪽을 따를지 정해져 있지 않다면 양쪽 결과를 표시하고 완료 판단을 보류합니다.

## 이렇게 요청합니다

- **상태 조회.** “이 티켓의 완료 여부, 계획 상태, PR 상태를 각각 어디서 확인했는지 알려줘.”
- **완료 기록.** 결과를 검토한 뒤 “제목 변경과 새로고침 검사가 통과한 것을 근거로 `TICKET_PATH#1`의 완료를 승인해. 검증 결과를 연결하고 승인 내역을 남긴 위치를 알려줘”라고 요청합니다.

[Bstack 티켓 보드 절차](../../release/core/workflows/bmad/board.md) · [BMAD 티켓 완료 기준](https://docs.bmad-method.org/start/why-bmad-works-this-way/#you-mark-work-done)
