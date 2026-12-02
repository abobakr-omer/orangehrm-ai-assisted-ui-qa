---
name: ui-qa-prd
description: Milestone 1 - write the PRD for the whole application described in config/project.md, separating PRD scope from the current QA testing scope. Use when the tester asks to create or regenerate the PRD.
disable-model-invocation: true
---

Regenerate Milestone 1 PRD from scratch using the UPDATED ui-qa-prd skill.

The new PRD must describe the COMPLETE OrangeHRM system, not only the modules
selected for the current QA testing scope.

IMPORTANT:

PRD Scope
= the complete OrangeHRM application and all reliably identified system modules.

Current QA Testing Scope
= only the modules/features selected for this assignment.

Do not confuse these two concepts.

Requirements:

1. Read:
   - .claude/skills/reusable-ui-qa/SKILL.md
   - .claude/skills/ui-qa-prd/SKILL.md
   - config/project.md
   - existing artifacts/01-prd/prd.md as historical context only

2. Regenerate:
   artifacts/01-prd/prd.md

3. Create a complete System Module Inventory covering all OrangeHRM modules
   that can be reliably identified.

4. For every module clearly identify:
   - Module Name
   - Module Purpose
   - Major Features
   - PRD Coverage Status
   - Current QA Scope
   - Reason when outside the current QA scope

5. The PRD must include requirements for the whole system.

6. Authentication and PIM remain part of the CURRENT QA testing scope.

7. Other OrangeHRM modules must still appear in the PRD even when they are:
   Current QA Scope = Out of Current Scope.

8. Do NOT automatically bring those modules into:
   - exploration
   - test design
   - execution
   - automation

9. Current testing scope must remain controlled by config/project.md.

10. For every functional requirement include where applicable:
    - Requirement ID
    - Module
    - Feature
    - Requirement
    - Current QA Scope
    - Acceptance Criteria
    - Known / Observed / Inferred / Unknown status where appropriate

11. Use unique and stable requirement IDs by module.

Examples:
   AUTH-FR-001
   PIM-FR-001
   ADMIN-FR-001
   LEAVE-FR-001
   TIME-FR-001
   RECRUITMENT-FR-001
   PERFORMANCE-FR-001

12. Do not invent detailed behavior that is not supported by available
    information.

When detailed behavior is unknown, explicitly mark it as:
   UNKNOWN

instead of fabricating acceptance criteria.

13. Preserve a clear distinction between:
    - full-system PRD coverage
    - current QA test-cycle coverage

14. Include a section summarizing:

    Full System Modules
    Current In-Scope Modules
    Current Out-of-Scope Modules
    Known Requirements
    Unknown Requirements
    Assumptions
    Dependencies
    Risks

15. Validate the regenerated PRD for:
    - complete module inventory
    - unique requirement IDs
    - no accidental testing-scope expansion
    - no unsupported invented behavior
    - clear acceptance criteria where evidence exists

16. Replace the current:
    artifacts/01-prd/prd.md

    with the newly regenerated system-wide PRD.

17. Do NOT modify:
    - exploration.md
    - test-cases.csv
    - test-suite-review.md
    - execution results
    - automation files
    - bug reports

18. Do NOT automatically start Milestone 2.

After regeneration, report:
- total modules documented
- modules currently in QA scope
- modules outside current QA scope
- total functional requirements
- number of UNKNOWN requirements
- PRD output path

Then STOP.