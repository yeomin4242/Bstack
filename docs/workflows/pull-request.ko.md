# PR 생성·상태 확인·병합

[English](pull-request.md) · [사용 가이드](../usage.ko.md)

PR을 열려면 검증한 브랜치와 병합 대상 브랜치를 알려줍니다. 이미 열려 있는 PR이라면 주소와 이전 검증 결과를 함께 전달합니다.

```mermaid
flowchart TD
    accTitle: PR을 열거나 상태를 확인하거나 병합하기
    accDescr: PR 생성은 주소를 반환하면 끝납니다. 상태는 Babysit으로 확인하고, 승인과 독립 검증이 있는 병합은 Shipping으로 진행합니다.
    Start([검증한 브랜치 또는 기존 PR]) --> Existing{열려 있는 PR이 있나요?}
    Existing -->|아니요| Open["bstack · 리뷰용 PR 생성 요청"]
    Open --> OpenResult([PR 주소 또는 설명 초안 반환])
    Existing -->|네| Goal{어떤 작업을 하나요?}
    Goal -->|상태 확인| Babysit["bstack-babysit · CI와 리뷰 확인"]
    Babysit --> Status([PR 상태 보고])
    Goal -->|병합| Ship["bstack-ship · 현재 head와 base 확인"]
    Ship --> Gates{"병합 권한, 현재 체크·승인, 독립 검증을 갖췄나요?"}
    Gates -->|아니요| Stop([막힌 이유 보고])
    Gates -->|네| Merge["Git 호스팅 서비스에 병합 요청"]
    Merge --> Observed{서비스에서 병합을 확인했나요?}
    Observed -->|네| Merged([병합 결과 보고])
    Observed -->|아니요| Reread["PR을 다시 조회하고 필요한 재검증 안내"]
    Reread --> Stop
```

## 이렇게 요청합니다

- **PR을 열 때는 `bstack`.** “검증한 북마크 제목 변경을 `main`으로 보내는 PR을 열어줘. 변경 범위와 실행한 확인 절차, 실제 결과를 설명에 담고 PR 주소를 알려줘.” Git 호스팅 서비스에 접근할 수 없으면 PR 설명 초안을 반환합니다.
- **상태를 확인할 때는 `bstack-babysit`.** “이 PR의 CI, 리뷰, 충돌 여부를 확인하고 병합 전에 남은 일이 있으면 알려줘.” Git 호스팅 서비스에서 조회한 현재 상태를 받습니다.
- **병합할 때는 `bstack-ship`.** “현재 head와 base에 대한 필수 체크와 승인, 독립 검증을 확인해줘. 모든 조건을 충족하면 이 PR을 병합해도 돼. 빠진 조건이 있다면 그 자리에서 멈춰줘.”

## 커밋이 바뀌었을 때

PR에 올린 커밋이나 병합 대상 커밋이 달라지면 이전 검증이 여전히 유효한지 확인해야 합니다. 커밋 변경으로 병합이 거절되면 PR을 다시 조회하고 다음 요청에 필요한 재검증을 알려줍니다. 병합 시점까지 대상 커밋을 정확히 고정해야 하는 요청은 Git 호스팅 서비스가 그 조건을 보장할 수 있어야 합니다. 변경을 인수한 뒤에는 [티켓 완료 흐름](ticket-completion.ko.md)을 따릅니다.

[구현과 재개 흐름](build.ko.md) · [Bstack 병합 기준](../../release/core/engineering/playbooks/shipping.md) · [pstack PR 가이드](https://github.com/cursor/plugins/blob/main/pstack/docs/guide/06-verify-and-ship.md)
