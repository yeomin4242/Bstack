# Open, check, or merge a pull request

[한국어](pull-request.ko.md) · [Usage guide](../usage.md)

Use a verified branch and target branch name to open a PR. To act on an existing one, provide its URL and the evidence you already have.

```mermaid
flowchart TD
    accTitle: Open, inspect, or merge a pull request
    accDescr: Opening a PR ends with its link. Use Babysit for status and Shipping for an authorized, independently verified merge.
    Start([Verified branch or existing PR]) --> Existing{PR already open?}
    Existing -->|No| Open["bstack · Request a review-ready PR"]
    Open --> OpenResult([Return the PR URL or a draft description])
    Existing -->|Yes| Goal{What do you want to do?}
    Goal -->|Inspect| Babysit["bstack-babysit · Read CI and reviews"]
    Babysit --> Status([Report PR status])
    Goal -->|Merge| Ship["bstack-ship · Read current head and base"]
    Ship --> Gates{"Merge authorized, checks and approvals current, and independent evidence matches?"}
    Gates -->|No| Stop([Report blockers])
    Gates -->|Yes| Merge["Ask the forge to merge"]
    Merge --> Observed{Merge confirmed by the forge?}
    Observed -->|Yes| Merged([Report the merge])
    Observed -->|No| Reread["Re-read the PR and report required rechecks"]
    Reread --> Stop
```

## Example requests

- **Open with `bstack`.** “Open a review-ready PR for the verified bookmark title change against `main`. Include the scope, the check we ran, and the observed result. Stop when you have the PR link.” With no forge access, the workflow returns a draft PR description.
- **Check with `bstack-babysit`.** “Check this PR's current CI, reviews, and conflicts. Tell me what still blocks the merge.” This request returns the state it can observe from the forge.
- **Merge with `bstack-ship`.** “I authorize merging this PR after confirming its current head and base, required approvals and checks, and independent verification for those revisions. Stop if a requirement is missing.”

## When a revision moves

A change to the source or target revision can make earlier evidence stale. If the forge rejects a merge because a revision moved, Shipping re-reads the PR and reports which verification is needed for a later request. If the request requires an exact base through the merge, the forge must be able to enforce it. Use the ticket's [completion flow](ticket-completion.md) after accepting the result.

[Build flow](build.md) · [Bstack Shipping rules](../../release/core/engineering/playbooks/shipping.md) · [pstack PR guide](https://github.com/cursor/plugins/blob/main/pstack/docs/guide/06-verify-and-ship.md)
