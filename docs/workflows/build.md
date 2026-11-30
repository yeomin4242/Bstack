# Build, resume, and verify

[한국어](build.ko.md) · [Usage guide](../usage.md)

Bring the approved ticket and its Plan. For a small bug, bring the reproduction, expected behavior, and how you would check the fix. For paused work, bring the existing ticket and Plan paths to the new session.

```mermaid
flowchart TD
    accTitle: Build or resume and verify a change
    accDescr: Start or resume a tracked change, or fix a bounded bug directly. Check actual behavior before reporting the work as built.
    Start([Request implementation with bstack-build]) --> Tracked{Ticket or small fix?}
    Tracked -->|Ticket| Resolve["Resolve the approved ticket, Plan, and check"]
    Resolve --> Ready{Ready to build?}
    Ready -->|No| Missing([Report missing prerequisites])
    Ready -->|Yes| Resume{Baseline recorded?}
    Resume -->|Yes| Keep["Keep baseline and check current revision"]
    Resume -->|No| Save["Save starting revision before edits"]
    Tracked -->|Small fix| Bound["Reproduce and choose a check"]
    Bound --> Change["Make the scoped change"]
    Save --> Change
    Keep --> Change
    Change --> Verify{Actual behavior matches?}
    Verify -->|Yes| Built([Report evidence and mark any Plan built])
    Verify -->|Fixable within scope| Change
    Verify -->|Blocked or unavailable| Blocked([Report verification blocker])
```

## Example requests

- **Implement with `bstack-build`.** “Implement the approved bookmark title change. Rename a bookmark in the app and reload. Confirm that the new title persists and the URL is unchanged. Return the steps you ran and the observed result.”
- **Resume with `bstack-build`.** “Continue from this ticket and Plan. Compare the current Git revision with the recorded starting revision, pick up the remaining work, and rerun the acceptance check.”
- **Verify separately with `bstack-verify`.** Give the app, endpoint, or command, the expected result, and the version you want tested. A code review of the diff has a separate entry point, `bstack-code-review`.

## What to check before moving on

Match the proof to the behavior. For a UI change, record the steps and what appeared. For an API change, capture the request, status, and relevant response. For a CLI change, include the invocation, output, and exit status. If the application or test tooling is unavailable, report what you could observe and which check remains. Record who ran the check when independent evidence is required.

When implementation and verification finish, a tracked Plan can be marked `built`. Pass the ticket and Plan, changed files, and observed evidence to the reviewer.

[PR flow](pull-request.md) · [Ticket completion flow](ticket-completion.md) · [pstack verification guide](https://github.com/cursor/plugins/blob/main/pstack/docs/guide/06-verify-and-ship.md)
