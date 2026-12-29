# jstack conventions

## Independence

Keep skills independent of specific agents, models and harnesses. Adapt to available tools and project conventions. Keep dependencies explicit and limited to what each skill needs.

## Project boundaries

Resolve the target project before writing files. Keep project records in that project's repository. Never use the plugin installation as a fallback destination.

Respect the user's requested scope. Planning, documentation and verification alone do not authorize implementation, commits or deployment.

## Documentation

Follow the project's established documentation conventions. If documentation is required and no convention exists, ask the user whether to use [`wiki`](../skills/wiki/SKILL.md), [`project-docs`](../skills/project-docs/SKILL.md) or another format.

Never initialize a documentation system automatically.

Keep one authoritative source for each piece of information. Update existing records where appropriate and preserve historical evidence.

Feature mapping and explicitly requested verification produce documentation. Routine implementation checks report their results in conversation unless otherwise requested.
