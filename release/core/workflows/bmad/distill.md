# Bstack Distill Workflow (v7.3 — replaces legacy Ingest)

Loaded on demand by `bstack-research` to distill transcripts, threads, memos, or long documents into concise, source-referenced notes while keeping original sources untouched.

---

# BMad Distill

Distill sprawling source material — transcripts, threads, voice memos, or long documents — into a concise note a person or agent can read in one sitting and accept, challenge, or act on point by point without re-reading the source.

Keep each source untouched so every point stays verifiable. In headless or unattended runs skip questions and progress messages. Return only the final JSON object.

For each source that isn't plain text, extract its full text into a temporary file outside the input folders. If a single source is unreadable or cannot be extracted faithfully, stop and report (ask the user in interactive runs). In a multi-source run, skip unreadable inputs and list them at Finish; if no readable inputs remain, stop and report the failure.

Use the extracted text for distillation and review. Pass its path alongside the original in each handoff. Keep temporary paths out of citations and frontmatter.

Select files recursively, respecting requested exclusions in every handoff. Measure only source text, including content fetched from URLs. Exclude attachments from file counts and sizes.

To change defaults, invoke `/bstack customize` with the relevant `workflow` key.

## Scope

Purpose: `auto`.
Choose per note. Use `coordination` for decisions and outstanding work, `understanding` otherwise. In mixed collections give research its own treatment and bring decisions and open actions to the front of the overview.

Keep at most  workers active across writing and review, fewer when capacity requires it.

## Storage

Use a date from the filename or source only when it helps interpret the content. Otherwise, treat the source as undated.

- **Sources:** Leave sources already in the project in place. Copy external sources, their attachments, and fetched content unchanged into `{output_folder}/distill-sources`.
  Preserve file extensions. Name each copy `<slug>` or `YYYY-MM-DD-<slug>` for dated sources. Use a folder for a source with attachments. If the name is taken, append `-2`, `-3`, and so on.
- **Notes:** Use the folder the user or caller named. Otherwise use the folder of the document being worked on. If neither applies, use `{output_folder}/notes`.
- Before writing a note or assigning its path to a subagent, check whether the destination resolves to any input file. If so, add `-2`, `-3`, … before `.md` until the path is unused.

## Choose a workflow

Read and follow the first matching workflow in full.

- For one file, one URL, or a single directory containing just one source file, follow the corresponding `single-source.md` section in the bundled Bstack workflow file.
- If the user requests one note per source or per file, or the total size of the source text is 60 kB or more, follow the corresponding `multi-source.md` section in the bundled Bstack workflow file.
- Otherwise, follow the corresponding `single-source.md` section in the bundled Bstack workflow file for one directory or the corresponding `direct.md` section in the bundled Bstack workflow file for several inputs.

---

### Structure

Organize the note by the pyramid principle so a reader can take it in top-down and react to any point without re-reading the source:

- **Lead with the main point:** Briefly identify the kind of source, its author if known, and its date if it helps interpret the content. Then state the main conclusions the rest of the note supports.
- **Group supporting points:** Organize the supporting points into roughly 3–7 non-overlapping, logically ordered groups, each headed by its takeaway rather than a bare topic label.
- **Number each point:** Under each heading, write numbered points (`- **1.1**`, `- **1.2**`, `- **2.1**`, ...) — one claim per point, normally one sentence. Split a point if a reader could accept one part and reject another.
- **Keep supporting detail in the source:** State each point without packing in supporting history, examples, granular figures, or deep tables — link to the source instead. End with the numbers of any points that rest on weak, stale, or unverified evidence and a short note on what detail stays in the source.

### Fidelity and voice

- **Descriptive names:** Replace the source's shorthand labels with short, descriptive names that make sense on their own. On first mention, give enough context to tell who or what you mean.
- **Direct voice:** State each numbered point directly. Let citations carry attribution and name people or sources only when attribution, ownership, or conflict matters.
- **Strict grounding:** Include nothing the source does not say. Distinguish proposals, offers, and opinions from settled decisions or commitments, and flag any inferred premise not stated outright. Record owners, dates, figures, and conditions only as stated, adding calendar dates beside relative ones ("next Monday") when the source date is known. Compute date math via shell.
- **Reversals:** Give the final position and note any reversal or correction.
- **Oversized sources:** If a source's text exceeds 60 kB ( bytes) or does not fit whole in context, read it in sequential chunks with running notes and settle cross-chunk reversals against the source before writing.
- **Alternatives:** When a source recommends a choice, preserve which alternatives it ruled out and why.
- **Unsettled points:** Mark an uncertainty inline (`Unsettled: ...`) only if it could change a conclusion, decision, or next action.
- **Quotes:** Quote verbatim where exact wording carries weight (commitments, customer language).
- **Fetched sources:** Record the original URL in frontmatter. Use the saved local copy for citations and review.
- **Clickable citations:** In every point, link a short, descriptive phrase to the supporting passage in the specific file. Use a Markdown link relative to the note (``phrase` (`<path#L23>`)` or ``phrase` (`<path>`) 00:12:40`). For extracted text, cite the original page, section, or timestamp. Use `#L` only for line numbers in the original.

---

### Finish

- **Interactive:** Report one line: `Distilled: `source` (`path`) — <source description in ≤30 tokens> — into `note` (`path`)`. Do not recap the note or review results.
- **Headless:** End with one JSON object: `{"note": "<path>", "source": "<path>", "unsettled": <count>}`.

---

1. Read all readable source text in full, including every selected source file in each directory.
   - Write the Markdown body with your editor. Then run perform the equivalent file/Git/evaluation step natively without external helper scripts. Repeat `--source` for each additional original. The script preserves the body and makes local paths relative to the note.
3. Use the following prompt for the combined review.

   Wait for the review. Check each finding against the originals before editing, fix real issues, and record genuine cross-source conflicts inline.

### Finish

- **Interactive:** Report only `Distilled: `<combined note title>` (`path`)`, plus a `Skipped: ...` line if any inputs were skipped. Do not recap the note or review results.
- **Headless:** End with one JSON object: `{"note": "<combined>", "unsettled": <count>}`. Add `"skipped": ["<input>"]` when any inputs were skipped.

---

1. Count each readable source file separately if the user requests one note per file or the total size of the directory's source text is 60 kB or more. Otherwise count the directory as one source.

   Process each readable source yourself using this prompt.
   Fill in absolute paths, using a unique output path per note. Omit the URL and extracted text fields when they don't apply.

   > Read and follow the corresponding `source-note.md` section in the bundled Bstack workflow file.
   >
   > - `source` = `<local source path>`
   > - `output_note_path` = `<note path>`
   > - `purpose` = choose coordination for decisions or outstanding work, understanding otherwise
   > - `original_url` = `<original URL>`
   > - `extracted_text` = `<extracted text path>`

   If only one note results or the user requested only per-source notes, skip to Finish. Otherwise use the reviewed notes as inputs and follow the corresponding `distill.md` section in the bundled Bstack workflow file.
   - Write the Markdown body with your editor. Then run perform the equivalent file/Git/evaluation step natively without external helper scripts. Repeat `--source-note` for each additional note. The script preserves the body and makes local paths relative to the note.
3. Use the following prompt for the combined review.

   Wait for the review. Check each finding against the originals before editing, fix real issues, and record genuine cross-source conflicts inline.

### Finish

- **Interactive:** If you wrote a combined note, report only `Distilled: `<combined note title>` (`path`)`. Otherwise, report one line per source: `Distilled: `source` (`path`) — <source description in ≤30 tokens> — into `note` (`path`)`. Add a `Skipped: ...` line if any inputs were skipped. Do not recap the notes or review results.
- **Headless:** After saving all edits, count `Unsettled:` markers in each note. End with one JSON object: `{"note": "<combined>", "unsettled": <count>, "notes": [{"note": "<path>", "source": "<path>", "unsettled": <count>}]}`. Omit the top-level `note` and `unsettled` if there is no combined note, and add `"skipped": ["<input>"]` when any inputs were skipped.

---

## Review Distilled Note

Before opening `sources` or `source_notes`, read the note at `note` and flag any gaps that make it hard to follow on its own.

If given `source_notes`, check the note against them and spot-check the originals. Otherwise, read every source file in full — in sequential chunks if a file exceeds 60 kB ( bytes) — and check the note against it. Use `extracted_text` where supplied.

Do not edit any file. Return only concrete findings with exact locations in the note and, for fidelity issues, in the source. If none, return `No issues found.`

Flag every instance of:

- an important point, caveat, or open question dropped or distorted. In a combined note, flag a missing caveat or open question only if it reveals a disagreement between sources or could change what the reader concludes.
- a misquoted fact, quote, or attribution, or a missing or broken relative path in frontmatter or citation links;
- a proposal or offer shown as settled, a reversed point shown in an earlier state, an unflagged inference, or a point that bundles distinct claims;
- when reviewing multiple sources: a hidden cross-source disagreement, a reversal misfiled as an unresolved conflict, or supporting detail packed into the combined note instead of left in the sources or per-source notes.

---

**Upstream source:** [BMAD-METHOD (`core-tools/bmad-distill`)](https://github.com/bmad-code-org/BMAD-METHOD/tree/8ab4695d53138a554fb473030fd11cfb47c6dafc/skills/core-tools/bmad-distill)
