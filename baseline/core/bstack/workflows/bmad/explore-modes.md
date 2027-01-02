# Bstack Read-Only Code Exploration Modes (`how` · `why` · `impact` · `walkthrough`)

Loaded on demand by `bstack-explore`. Strictly read-only — never modify code, plans, or tickets.

---

## Mode 1: `how` (Trace Code Behavior)

### How

Explore the codebase to answer "how does X work?" questions.

If the scope is ambiguous, state your interpretation and explore. The user can redirect.

#### 1. Explain

Spawn one Task subagent with `subagent_type: generalPurpose` and `readonly: true` that explores and explains in one pass. Give it the user's question and this brief:

> You are writing an architectural explanation for a senior engineer. Explore the codebase and write an explanation that a senior engineer unfamiliar with this area could read and walk away with a solid mental model. They should understand the architecture well enough to start working in it confidently. You have read-only access to the codebase.

#### 2. Present

Present the subagent's output. Light edits for clarity or context from the conversation are fine. Do not substantially rewrite it.

---

## Mode 2: `why` (Trace History & Rationale)

### Why

Answer from the record, not the code: read the commits and PR discussions that introduced the target and each later change, and other sources if the trail is thin. Cite what the authors wrote, mark your own inferences as inferences, and say what the record does not answer.

---

## Mode 3: `impact` (Blast Radius)

### Blast radius

Find what a change breaks somewhere else, before it ships. Use for "blast radius of X", "what could this break", or reviewing a small diff you don't trust yet.

Companion to `how` and `why`. `how` tells you what the code does. `why` tells you why it's shaped that way. Blast radius tells you what it breaks somewhere else.

Listing the callers is not the job. The agent can grep those in a second. The job is the breakage grep won't show you.

#### Don't trust your own writeup

A blast-radius writeup that sounds right is worthless. It reads as convincing whether or not it's true. So don't hand back the writeup. Find the one or two facts the whole thing depends on and prove them by running code.

##### How sure are you

For each fact the change's safety depends on, get it as far down this list as is cheap, and say where it stopped.

1. You said so. Worthless on its own.
2. You pointed at the line. A real `file:line`, or the library's own source.
3. You showed the bad case can't happen. You walked the failure step by step and it doesn't reach.
4. You ran it. A script or test that calls the real code and fails loud if you're wrong.
5. You reproduced it in the running app.

Step 4 is usually one small script that imports the same library the app ships and calls the exact function you're worried about.

#### Steps

1. Read the change. The diff, the symbols it adds, changes, and deletes, and what it now does differently, including the part the diff doesn't spell out. Pull the PR and its commits.
2. Find the one fact it's safe because of. Most changes that look risky are safe because of a single fact, like "this call only drops already-dead cache entries and does nothing else". Find that fact. If it holds, most risky cases are cleared at once. Spend your time here, not on a long list of maybes.
3. Look where grep stops. Read the source of the library you call, and check its pinned version and any local patch. Work out when things run: microtasks, unmount and teardown, Solid versus React. Follow what a symbol search misses: the JSON an API returns, a DB column, a wire format, another language reading the same bytes, a feature flag, code three hops downstream.
4. Be honest about each risk. Give it a real chance of happening and a real cost if it does. Keep the risks you confirmed. List the ones you checked and cleared separately. Cite a real `file:line`, a search that finds nothing is still an answer, and never make up a caller or an API.
5. Prove the one fact. Write a script or test that runs the real code, run it, and paste what happened.
6. For a big or wide change, run it as an `arena`. Ask more than one model the same question and merge the answers. Different models catch different real bugs.

#### What to hand back

- **What it does.** What changed, including the part that isn't obvious.
- **The one fact it's safe because of.** State it, say which step you got it to, and show the proof. If you couldn't prove it, write unproven.
- **Risks.** Each names how it breaks, the `file:line`, how likely and how bad, and how to check. Paste the proof for the ones that matter.
- **Cleared.** What you checked and why it's fine.
- **Before you merge.** The cheapest test or repro that catches the real bug, including the script you wrote.

Write it through `unslop`, cite real code, and strip anything private before it goes anywhere public.

**Reply:** the writeup above, with the one safety fact either proven or marked unproven.

---

## Mode 4: `walkthrough` (Interactive Code Tour)

Guide a human review of a target, one block at a time. They may
stop to inspect, edit, or test. Keep track of which blocks the
user has called done. A block or the review as a whole is done
only when the user says it is.

### Terms

- **Target:** The commit, PR, file, or directory being reviewed.
- **Review:** The session. Done when the user says it is.
- **Block:** One slice of the walkthrough. Accepted only when the user
  says so.
- **Review narrative:** The human-facing writeup. Organized in blocks.
  Owns block review status.
- **Review log:** Append-only record of review activities and outcomes.
- **Finding:** A concrete issue from inspection.
- **Move:** A user-selected action, maybe from a repertoire of
  moves in the walkthrough step.

### Human attention is scarce

Show only what a human needs to see. Do not distract them. Write
the log, edit the narrative, look things up, reason — but do not
put it in the session.

Write the log and the narrative by shell command, never with a
file-editing tool: the host shows the user a diff for those. Do it
after the text the user asked for, and say nothing about it unless
it failed.

### Write for a human

The session output and the review narrative file are for a human.
Assume that said human has reasonable understanding of the
surrounding context, but doesn't know anything about the target
except things that have been mentioned in this session. Leave the
brief log style to the log.

### Clickable file refs

Never write a file or `file:line` reference in human-facing output
as plain text.

In the review narrative file, every file and `file:line` must be a
markdown link relative to that file (``label` (`<relative-path>`)`).

In the session, never write a markdown link. Use a form the host
can click: a Cursor code citation (`startLine:endLine:path` on the
opening fence); a VS Code `#file:path`; or a CWD-relative
`path:line` with no leading `/`. If unsure, use `path:line`.

### Block shapes

**Intent** (block 1). What the change is for and why it exists now.
If the target's ticket states the intent, paste it verbatim; failing
that, a plan file's intent section. Otherwise generate from what you
know about the target, no more than 300 tokens. Include a short note
on where you got it from.

**Broad strokes** (block 2). What the change generally is, and its top
level: the three to five entry points a reader would open first, each
with one clickable reference and one clause saying what it is. This is
neither a second prose account of the intent nor an index of every
changed file. If you find yourself listing a layer's files, stop; that
belongs in the slices. Test: the reviewer can open the linked spots in
order and understand the mechanism without reading anything else.

**Slices** (middle blocks). One concern per block, not one file. Lead
with the mechanism in two or three sentences, then the specific places
with references.

For a simple change applied to a large number of files, group the
files by how they were changed (one or several groups). Treat each
group as a slice: one or two worked examples, plus a clickable list
of the rest that got the same treatment.

**Periphery** (last block). Docs, build registration, small enablers.
References only, one clause each.

### Workflow

Follow the step files in order. Read one step fully, execute it, then
load the next step only when directed. Do not skip, reorder, or
pre-load steps.

### FIRST STEP

Read fully and follow: `step-01-orientation.md` to begin.
### Step 1: Orientation

Understand what the target is and what it is for. When a ticket
covers the target (initiative-, epic-, story-, spike- or bug-*.md
under the initiative folder, or an older SPEC*.md), read it first
and in full and trust it. Then use the plan, PR description, and
commit messages when they exist. Ask the user questions until you
know both.

#### NEXT

Read fully and follow: `step-02-narrative.md`
### Step 2: Create review narrative

Write the review narrative and the review log in a new folder
`walkthrough-<slug>/` under
`{output_folder}/{active_initiative}/`: the narrative as
`walkthrough-<slug>.md`, the log as `walkthrough-<slug>-log.md`.
`<slug>` is a short review slug; check that the folder name is
unused before creating it.

- **Review narrative:** Write blocks in the Block shapes. Use
  unchecked boxes for unvisited, in-progress, or reopened blocks,
  labeling their state; check a block when the user indicates they
  are satisfied with it. Note whether it changed during review and
  identify the current block. Work performed on a block does not
  itself mean it is accepted.
- **Review log:** Read and use `templates/log-template.md`.
  Keep findings, decisions, edits, and test results out of the review
  narrative.

If you are running in a sidebar of VS Code, Cursor, or another
editor, open the narrative file in the editor.

Humans often understand boxes and arrows better than walls of code.
If the change is bigger than 50 lines and adds structure that is not
contained in one relatively small place in the code, offer the Draw
move for the whole change, in 50 tokens or less: the suggested kind
of drawing and why.

#### CHECKPOINT

Is the narrative file on disk? Block 1 links into it. Do not load
the next step until it is.

#### NEXT

Read fully and follow: `step-03-walkthrough.md`
### Step 3: Walkthrough

Give the block's link into the narrative, its content in that block's
shape.

On block 1, list the moves in one line so the user knows the
repertoire; past seven, name seven at random and say how many more
there are. On every block, suggest 1-3 moves that fit; when more fit
than you will name, prefer ones not yet suggested in this review.
Then stop. The named moves are not exhaustive; if something else is
more obvious, suggest that instead. The user may choose something you
did not suggest, or just ask a question: answer it in this session
with clickable references, without any formal review skill. Do what
the user says. Stay with the current block until the user explicitly
says it is done.

Do not add status chatter ("still current", "waiting on you") on
later turns unless the reviewer asks where they are.

If they reject a block's shape, rewrite that block in the shape they
describe, in both the session and the narrative, and record the
constraint in the log so it applies to every later block. Do not
present the same block a third time in a different shape without
being asked.

When they say the block is done:

- present the next block first so they can keep going.
- then record that the previous block is done: check it
  in the narrative silently, and revise the remaining narrative if it
  needs to change.
- If the tree is dirty, ask the user whether to commit.
  A dirty tree is generally undesirable; the user can still move on.

### Moves

A repertoire the user may select from. Do not start a move unless the user
picks it. Record the outcome in the review log and keep their place in
the review narrative.

- **Second opinion:** Put a question to a fresh subagent that does not have this review's conversation. Do not use any formal review skills. Suggest it when your own read may be anchored by the review so far.
- **Formal review:** Use the most appropriate formal review skill available. If it's code and `bstack-code-review` skill is installed, prefer that unless the user says otherwise. Suggest it for the riskiest block of the change.
- **Test:** Help test the part under discussion. Identify useful checks and expected behavior, run what you can, and guide the user through observations that need them. Record what was actually tested, the results, and anything still unverified. Suggest it when behavior is easier to check than to reason out, or the tests do not cover it.
- **Drive:** Start the app and tell the user which buttons to push to see the target do its thing. Suggest it when the target is observable and the user has the app at hand.
- **Demo:** Exercise the change yourself and show the user what happened: screenshots or a transcript, in a rendered view the host offers; say which. Save them in the walkthrough folder and link them from the log. Suggest it when the target is observable and the user would rather watch than drive.
- **Draw:** Diagram the mechanism of the block, or of the whole change, showing only what the linked code does and marking what is new or changed, in a rendered view the host offers; say which. Pick the kind from what is new: a class diagram for new types and dependencies, a sequence diagram for a flow across components, or a state diagram for states. Label each relationship in words ("implements", "calls", "owns") rather than relying on arrowhead or diamond notation. Save the source in the walkthrough folder and link it from the log. Suggest it when the change adds structure the code doesn't show in one place.
- **Wrap-up:** The review is finished. Guess the follow-through
  this work was for (e.g. merge the PR, write the review, commit
  and push if they edited) and ask the user if that is what they
  want. Do not do it until they say so. Do not end with only a
  summary in chat. Suggest it when every block has been gone
  through. _None._

---

**Upstream source:** [pstack (`how`, `why`, `blast-radius`) & BMAD-METHOD (`bmad-walkthrough`)](https://github.com/cursor/plugins/tree/af458a9b16b38f5777f6961c27cd628910380dfa/pstack/skills)
