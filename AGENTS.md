# Agent instructions

## Engineering principles

- YAGNI: implement only requirements needed by the current milestone. No speculative features or extension points.
- KISS: prefer straightforward, readable solutions and small, focused changes.
- Prefer the language's standard library and native platform APIs before adding dependencies. Justify each new dependency.
- No obtuse abstractions: introduce an abstraction only when concrete use cases demonstrate its value. Prefer explicit control flow and descriptive names.
- Keep responsibilities narrow; test observable behavior and document important tradeoffs.

## Development workflow

- Work in small, independently reviewable slices.
- Run applicable formatters, linters and tests before committing.
- Report checks that could not be run; never claim unverified success.
- Keep documentation current; do not weaken acceptance checks to pass CI.

## TypeScript

- Enable strict TypeScript checks; avoid any and unsafe assertions.
- Prefer native JavaScript and Node.js APIs before dependencies.
- Use descriptive names and explicit types at public boundaries.
- Run npm run format, npm run format:check, npm run lint, npm run typecheck and npm test before committing.
- Commit the npm lockfile and use npm ci in CI once generated.
- Report any checks that could not be executed.
