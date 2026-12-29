---
name: feature-map
description: Map user-facing behavior, entry points, expected outcomes and verification recipes. Use when asked to map features or update documented behavior.
---
# Feature map

Save the map using the project's [documentation conventions](../../references/stack-contract.md#documentation). Follow the established workflow for feature records or ask which format to use if none exists.

## Map behavior

Read existing feature records and relevant requirements and decisions. Inspect routes, menus, commands, tests, and source entry points to identify the requested behavior. Start with the requested feature or a few important workflows; do not inventory the whole product unless requested.

Update the existing feature description where possible. Preserve identifiers and relevant links. Distinguish agreed requirements from observed behavior and surface ambiguities.

Document relevant entry points, prerequisites, outcomes and affected variants. Include cross-feature journeys where shared state matters. Use actual commands and selectors from project tooling or existing setup. Note missing drivers or accounts and label unexecuted recipes unvalidated.

Keep the map small. Share common setup and cleanup instructions across recipes.

## Finish

Report where the map lives, what remains uncertain and which checks still need to run. Preserve verification history without treating past results as proof of current behavior.
