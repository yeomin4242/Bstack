# Ticket status and completion

[한국어](ticket-completion.ko.md) · [Usage guide](../usage.md)

Use `bstack-tickets` with the owning file and local ID. To accept the work, bring the actual result of the ticket's verification and an authorized approval.

```mermaid
flowchart TD
    accTitle: Check or record ticket completion
    accDescr: Read the ticket, Plan, and PR states. Record completion only when acceptance is authorized and there is a designated record.
    Board([Open bstack-tickets with the ticket path and ID]) --> Read["Read the ticket, Plan, and available PR state"]
    Read --> Action{Read or record?}
    Action -->|Read| Report([Report each state and its source])
    Action -->|Record completion| Source{Completion source resolved?}
    Source -->|No| Conflict([Report conflicting sources and defer])
    Source -->|Yes| Accepted{Authorized acceptance and evidence?}
    Accepted -->|No| Pending([Report what is missing])
    Accepted -->|Yes| Record["Write the decision to the project's record"]
    Record --> Done([Report the ticket as done])
```

## Read each state where it lives

| State | Where to look |
| --- | --- |
| Implementation `built` | The Story Plan and its verification evidence |
| PR `merged` | The PR's observed state in the forge |
| Ticket `done` | The authorized acceptance in the project's designated record |

With no tracker, completion of an Epic's entry goes in that Epic's `.memlog.md`. For standalone work, use the ticket's own decision record. If the tracker and local record disagree without a designated source, report both and leave completion unconfirmed.

## Example requests

- **Check.** “Read this ticket and report its completion, Plan, and PR states with the source for each.”
- **Accept.** Once you've reviewed the evidence, “I accept ticket `TICKET_PATH#1` based on the successful rename-and-reload check. Record the completion decision with a link to that evidence and show me where it was recorded.”

[Bstack Board workflow](../../release/core/workflows/bmad/board.md) · [BMAD: You Mark Work Done](https://docs.bmad-method.org/start/why-bmad-works-this-way/#you-mark-work-done)
