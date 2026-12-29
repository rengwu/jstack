# jstack development

See the [skill list](README.md#skills). Follow the [shared conventions](references/stack-contract.md) for jstack development and project work.

The reader source is `skills/wiki/assets/_build.mjs`. Preserve its bundled licenses. For requested development records, use the existing wiki in `docs/wiki/` and track the Markdown and relevant evidence. The local reader copy and generated HTML are ignored. Copy the canonical asset to `docs/wiki/_build.mjs` when missing or outdated, then build and run `--check`. Preserve `examples/wiki/`. When intentionally updating the example reader, synchronize its builder, rebuild and check its HTML.

Keep synthetic fixtures and temporary sessions outside the repository. Preserve historical records and example evidence. Never install packages or create package/lock files for wiki work. Reader tests use Node built-ins.

Run `node --test scripts/*.test.mjs` for reader behavior changes. Build/check `examples/wiki/` when the example changes. Validate all skill frontmatter and the plugin manifest with the installed skill-creator/plugin-creator validators before handoff. Plugin-authoring changes belong in this source directory; project work using the skills belongs in the target project. The original Desktop planning-wiki is a preserved starting reference.

`grill-form` optionally uses `grill-me` for interviews. Keep that dependency one-way. It owns its input, interpretation and prepared page, uses sibling `fungi-ui` assets and follows `fungi` for native sessions and completion. Keep all skill resources in this repository; installed workflows must not rely on another source checkout. Fungi and Node.js 22+ are runtime prerequisites. Routine callers supply JSON and run the prepared assembler without reading the component guide or developing UI. No package installation or browser-tab launcher is needed.

Run `node --test scripts/*.test.mjs` for Fungi workflow or shared UI changes, then the relevant native smoke checks in `docs/wiki/verification/setup.md`. Retain generated bundles and Fungi results for reopening; keep synthetic sessions outside the plugin and target project. Fungi owns completion for its workflows.

Screencap is deprecated and preserved under `archive/screencap/`, including its original relative skill/script layout, app, source, completion helper, references, tests, and mockups. Keep it outside active skill discovery and the default test suite. Explicit archive checks run with `node --test archive/screencap/scripts/*.test.mjs`; see its README. Preserve mixed-feature historical wiki records in place.
