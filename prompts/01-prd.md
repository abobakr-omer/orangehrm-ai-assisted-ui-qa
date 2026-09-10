# Milestone 1 — PRD Generation Prompt

## Purpose

Generate a UI-focused Product Requirements Document using the project
configuration and live application inspection.

## Inputs

- `config/project.md`
- Project URL defined in the configuration

## Required Tool

- Playwright MCP

## Expected Output

- `artifacts/01-prd/prd.md`

## Prompt

Use the `reusable-ui-qa` skill.

Read:

- `config/project.md`

Act as a Senior Business Analyst and Senior QA Engineer.

Use Playwright MCP to inspect the configured application's in-scope UI
without performing destructive actions.

Generate:

`artifacts/01-prd/prd.md`

Cover ONLY the configured UI testing scope.

Do not perform API testing.

The PRD must contain:

1. Document Metadata
2. Project Overview
3. Product Purpose
4. User Roles / Personas
5. In-Scope Modules
6. Out-of-Scope Modules
7. Functional Requirements
8. Unique Requirement IDs
9. Business Rules
10. UI Validation Requirements
11. Main User Workflows
12. Acceptance Criteria
13. Negative / Error Behavior
14. Test Data Requirements
15. Assumptions
16. Dependencies
17. Risks
18. Unknown Requirements
19. Requirement Traceability Seed

Use requirement IDs following this generic format:

`<MODULE>-FR-<NUMBER>`

Examples:

`AUTH-FR-001`

`PIM-FR-001`

For every requirement or important observation, distinguish between:

- OBSERVED
- INFERRED
- UNKNOWN

Do not present inferred behavior as confirmed behavior.

Do not invent functionality that is not supported by either:

- the configured scope
- live UI evidence

Before finishing, review the generated PRD for:

- ambiguity
- duplicate requirements
- missing acceptance criteria
- non-testable requirements
- scope violations
- API-related content

Correct identified issues before completing the milestone.

At the end, report:

1. Output file created
2. Playwright MCP tools used
3. Screens/screens flows inspected
4. Assumptions made
5. Unknowns remaining
6. Any scope concerns