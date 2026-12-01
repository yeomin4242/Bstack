# 구현·재개·동작 검증

[English](build.md) · [사용 가이드](../usage.ko.md)

`bstack-build`에 계획 파일 경로와 연결된 티켓을 전달합니다. 현재 세션이 Poteto 모드에서 작업 범위를 정하고 호출할 수 있는 경우 `bstack-poteto` 하위 에이전트에 구현을 맡깁니다. 변경 검토, 인수 조건 재검증, 계획 갱신은 현재 세션이 맡습니다. 작은 버그라면 재현 방법, 기대 동작, 확인 방법을 알려줍니다.

```mermaid
flowchart TD
    accTitle: 새로 구현하거나 기존 작업을 이어서 검증하기
    accDescr: 승인된 티켓이나 범위가 명확한 작은 버그 수정을 구현하고 실제 사용자 동작으로 확인합니다.
    Start([bstack-build로 구현 요청]) --> Tracked{계획이나 티켓이 있나요?}
    Tracked -->|계획 또는 티켓| Resolve["계획, 검증 방법, 연결된 티켓 확인"]
    Resolve --> Ready{구현 준비가 됐나요?}
    Ready -->|아니요| Missing([부족한 조건 보고])
    Ready -->|네| Resume{시작 기준이 있나요?}
    Resume -->|네| Keep["기존 기준 유지 · 현재 커밋 확인"]
    Resume -->|아니요| Save["코드 수정 전 시작 기준 기록"]
    Tracked -->|작은 버그 수정| Bound["버그 재현과 검증 방법 확인"]
    Bound --> Change["bstack-poteto에 정해진 범위의 구현 위임"]
    Save --> Change
    Keep --> Change
    Change --> Verify{Build 세션이 인수 조건을 확인했나요?}
    Verify -->|네| Built([검증 결과 보고 · 해당 계획은 built])
    Verify -->|범위 안에서 수정 가능| Change
    Verify -->|수정·검증 차단| Blocked([검증을 막은 이유 보고])
```

## 이렇게 요청합니다

- **구현할 때는 `bstack-build`.** “승인된 북마크 제목 변경을 구현해줘. 앱에서 제목을 바꾸고 새로고침한 뒤, 새 제목이 유지되고 URL은 그대로인지 확인해줘. 실행한 절차와 관찰한 결과를 알려줘.”
- **이어서 작업할 때도 `bstack-build`.** “이 티켓과 계획에서 이어서 진행해줘. 기록한 시작 커밋과 현재 커밋을 확인하고, 남은 작업을 마친 뒤 인수 조건을 다시 검사해줘.”
- **별도로 확인할 때는 `bstack-verify`.** 실행할 앱·엔드포인트·명령, 기대 결과, 검증할 버전을 알려줍니다. 코드 변경점 자체를 검토하려면 `bstack-code-review`를 사용합니다.

## 다음 단계에 넘길 검증 결과

검증은 실제 사용자가 접하는 곳에서 합니다. UI 변경은 조작 순서와 화면에 나타난 결과를, API 변경은 요청·상태 코드·응답을, CLI 변경은 실행한 명령·출력·종료 상태를 남깁니다. 앱이나 검증 도구를 실행할 수 없다면 어디까지 확인했고 어느 검사가 남았는지 적습니다. 독립 검증이 필요할 때는 누가 실행했는지도 기록합니다.

구현과 검증을 마치면 해당 계획을 `built`로 기록할 수 있습니다. 검토자에게 티켓과 계획 경로, 변경 파일, 직접 확인한 결과를 넘깁니다.

작업을 재개할 때는 Plan의 실행 기록을 실제 변경과 기존 하위 에이전트의 상태에 대조합니다. 이미 돌아온 변경은 먼저 검증하고, 작업 중인 에이전트가 없는 범위에서만 남은 구현을 위임합니다.

[PR 처리 흐름](pull-request.ko.md) · [티켓 완료 흐름](ticket-completion.ko.md) · [pstack 검증 가이드](https://github.com/cursor/plugins/blob/main/pstack/docs/guide/06-verify-and-ship.md)
