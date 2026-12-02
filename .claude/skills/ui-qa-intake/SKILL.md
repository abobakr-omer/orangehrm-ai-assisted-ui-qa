---
name: ui-qa-intake
description: Intake for new scope - a new module, feature or user story. Clarifies what is being added, checks it against the existing scope and test cases for overlap, and proposes the config and artifact changes for approval before anything is created. Use when the tester brings a new requirement, user story or module to test.
disable-model-invocation: true
---

# UI QA - Intake for New Scope

## Purpose

Decide **where new work belongs before any file is created**. Intake changes nothing until the tester approves the proposal.

Read the shared policy first: `.claude/skills/reusable-ui-qa/SKILL.md`.

---

## Step 1 - Understand what arrived

Collect, asking for anything missing:

- the requirement or user story text, and its acceptance criteria
- the module it belongs to (ask - never infer it from the title alone)
- whether it is **new behavior** in an existing module, a **new module**, or a **change** to behavior already covered

If the type is unclear, ask. Do not decide silently.

---

## Step 2 - Check what already exists

Read:

- `config/project.md` - in-scope and out-of-scope modules
- `artifacts/01-prd/prd.md` - is this behavior already described?
- `artifacts/03-test-design/test-cases.csv` - search by module, feature and keywords for cases that already cover it
- `evidence/bugs/` - open bugs in the same area

Report every possible overlap with the matching IDs (requirement, test case, bug).
**An overlap is a candidate, not a verdict:** compare the actual behavior and acceptance criteria, not just names or numbers.

---

## Step 3 - Propose, then wait

Present one proposal:

1. **Scope change** - the exact lines to add to `config/project.md` (in scope / out of scope).
2. **Milestones to run** - usually PRD update → exploration of the new area → test design for it, then the Manual or Automation route.
3. **New IDs** - the next free requirement and test case ID ranges, so traceability stays continuous.
4. **Overlaps** - which existing cases will be reused, updated or retired, and why.
5. **Risks and unknowns** - anything that needs an answer before exploration.

Then stop and wait for the tester's approval or changes.

---

## Step 4 - After approval

Apply only the approved `config/project.md` change, update `docs/status.md` with the new scope and the next milestone, and stop.
Do not start the next milestone automatically.

---

## Never

- create artifacts, test cases or automation during intake
- widen the scope beyond what was supplied
- modify or delete existing test cases without listing them in the approved proposal
