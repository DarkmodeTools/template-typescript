# Agent instructions

## Engineering principles

- YAGNI: implement only requirements needed by the current milestone. No speculative features or extension points.
- KISS: prefer straightforward, readable solutions and small, focused changes.
- Prefer the language's standard library and native platform APIs before adding dependencies. Justify each new dependency.
- No obtuse abstractions: introduce an abstraction only when concrete use cases demonstrate its value. Prefer explicit control flow and descriptive names.
- Keep responsibilities narrow; test observable behavior and document important tradeoffs.

## Architectural boundaries

- Document architectural invariants and protect them with tests. If a change requires violating one, explain the blocker and options before working around it.
- Depend on documented external contracts. Propose a stable interface when information is missing. Avoid coupling to private types, source paths or incidental log text.
- Make each subsystem independently testable. Separate I/O, parsing, decisions and reporting where appropriate. Split modules by responsibility without arbitrary line limits.
- When porting software, preserve required behavior and use idiomatic designs in the target language.

## Development workflow

- Work in small, independently reviewable slices.
- Run applicable formatters, linters and tests before committing.
- Report checks that could not be run; never claim unverified success.
- Keep documentation current; do not weaken acceptance checks to pass CI.
- Report incidental defects separately and obtain authorization before expanding scope.
- For work spanning sessions, leave concise notes on decisions, verification, open questions and the next step.

## Reviews and diagnostics

- Treat review requests as read-only unless changes are requested. Keep separate review scopes in distinct passes.
- Cite evidence and impact. Distinguish confirmed observations, probable causes and hypotheses. Identify the next check when evidence is incomplete.

## Testing and quality assurance

- All new and modified code must be covered by meaningful automated tests appropriate to its behavior and risk. Testing is part of the definition of done.
- Write unit tests for isolated logic, including relevant edge cases and failure paths.
- Write integration tests where components, services, persistence or external interfaces interact.
- Add regression tests for bug fixes wherever applicable; demonstrate the original failure before the fix when practical.
- Use Playwright for end-to-end tests when browser-based user journeys require validation. Prioritize critical workflows over exhaustive UI coverage.
- Prefer deterministic tests of observable behavior over implementation details. Avoid unnecessary mocks, brittle tests and arbitrary coverage targets.
- Run relevant tests before committing and keep applicable CI test gates enabled. Explicitly report any tests that cannot be executed or justified exceptions; never claim unverified success.
- Where applicable, test state transitions, serialization round trips, independent fixtures and malformed input.

## Code quality and architecture

- Follow DRY where duplication represents the same knowledge or business rule. Do not introduce abstractions merely to eliminate similar-looking code.
- Maintain clear separation of concerns and well-defined responsibilities.
- Prefer composition over inheritance where appropriate.
- Handle errors explicitly. Never silently swallow failures.
- Prefer immutable data where practical and minimise shared mutable state.
- Comments should explain intent, constraints and reasoning rather than restate the code.
- Avoid premature optimisation. Measure before introducing complexity for performance reasons.

## Security and dependency management

- Design for security and privacy by default.
- Follow the principle of least privilege.
- Never commit secrets, credentials or sensitive personal information.
- Validate untrusted input at system boundaries.
- Never disable security controls to work around implementation problems.
- Evaluate dependencies for necessity, maintenance status, security and licence compatibility.
- Avoid unnecessary collection, retention or transmission of user data.

## Change management

- Stay within the agreed scope of the task.
- Do not introduce unrelated refactoring or formatting changes.
- Do not silently change public contracts, APIs or established behaviour.
- Document breaking changes and provide migration guidance where applicable.
- Preserve existing functionality unless its removal is explicitly requested.
- Remove obsolete code rather than leaving commented-out implementations.
- When requirements are ambiguous and the decision has significant consequences, request clarification rather than inventing requirements.

## Documentation and observability

- Keep documentation, architecture descriptions and implementation aligned.
- Document significant architectural decisions and their rationale.
- Provide actionable error messages with sufficient diagnostic context.
- Use appropriate structured logging where applicable.
- Never expose secrets or sensitive information through logs or error messages.

## Definition of done

A change is complete when:

- The agreed requirements are implemented.
- Applicable formatting, linting, compilation and tests pass.
- Relevant documentation is updated.
- Security and compatibility implications have been considered.
- No unrelated changes have been introduced.
- Known limitations, assumptions and unverified checks are explicitly reported.

## TypeScript

- Enable strict TypeScript checks; avoid any and unsafe assertions.
- Prefer native JavaScript and Node.js APIs before dependencies.
- Use descriptive names and explicit types at public boundaries.
- Run npm run format, npm run format:check, npm run lint, npm run typecheck and npm test before committing.
- Commit the npm lockfile and use npm ci in CI once generated.
- Report any checks that could not be executed.
- Treat external data as `unknown` until validated at runtime. Type assertions alone cannot validate a payload.
- Use discriminated unions for mutually exclusive outcomes where helpful. Keep transport adapters separate from domain decisions.
- Test the documented external contract with sanitized fixtures, including malformed responses and failure paths.
