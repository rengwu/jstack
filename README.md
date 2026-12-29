# jstack

<img src="assets/logo.png" alt="jstack icon: a balanced cairn of four stones" width="34%" align="right">

18 skills for design, implementation, documentation and verification. Fungi powers native interviews and visual reviews.

<br clear="right">

## Skills

| Skill | Purpose |
| --- | --- |
| [work-until-grill](skills/work-until-grill/SKILL.md) | Continue work autonomously and use grill-form when a consequential decision needs user input |
| [grill-me](skills/grill-me/SKILL.md) | Clarify decisions through structured questions and summarize the outcome |
| [orchestrate](skills/orchestrate/SKILL.md) | Run a project as orchestrator with one implementor agent in another session; briefs, pushback, review and commits pass through mail files |
| [grill-form](skills/grill-form/SKILL.md) | Present interviews, visual reviews, and interactive previews in Fungi; collect decisions and feedback |
| [icon-design](skills/icon-design/SKILL.md) | Create four distinct icon prototypes from visual references and present them in grill-form for direction selection |
| [visual-spikes](skills/visual-spikes/SKILL.md) | Compare 3–4 visual prototypes in grill-form and refine the one you pick |
| [site-analysis](skills/site-analysis/SKILL.md) | Study a website's design language, layout, content blocks, typography and interactions |
| [fungi](skills/fungi/SKILL.md) | Handle Fungi availability, native sessions, completion, and response collection |
| [fungi-ui](skills/fungi-ui/SKILL.md) | Compose and style Fungi interfaces with shared components, themes, and assembly helpers |
| [project-docs](skills/project-docs/SKILL.md) | Keep concise docs, agent memory and handoffs under `docs/` on request |
| [wiki](skills/wiki/SKILL.md) | Create, edit, link, validate, and render pages and attachments without prescribing their purpose |
| [feature-map](skills/feature-map/SKILL.md) | Describe user-facing behavior, entry points, expected outcomes, and verification recipes |
| [verify-change](skills/verify-change/SKILL.md) | Exercise the real product and record build-specific results and evidence |
| [maintain-verification](skills/maintain-verification/SKILL.md) | Repair stale maps and verification tooling while reporting product regressions separately |
| [rule-lean](skills/rule-lean/SKILL.md) | Implement and simplify relevant code with practical performance and minimal unnecessary complexity |
| [rule-plain-ui](skills/rule-plain-ui/SKILL.md) | Create UI designs, mockups, prototypes, and implementations without unnecessary text or elements |
| [rule-adhd](skills/rule-adhd/SKILL.md) | Write clear, concise, and direct responses while preserving important details |
| [commit](skills/commit/SKILL.md) | Commit all changes, splitting as needed |

## Using the collection

The collection is packaged with a Codex plugin manifest in `.codex-plugin/plugin.json`. The skill instructions live in `skills/`; load them together so their relative references remain available.

The Fungi workflows require Node.js 22+ and the [Fungi app](https://github.com/rengwu/fungi/releases), with `fungi` on PATH. All workflow instructions, components, fonts, renderers, licenses, and assembly helpers ship here; no other source checkout is needed. Keep `grill-form`, `fungi` and `fungi-ui` as siblings when installing skills individually.

Feature maps and requested verification reports follow the project’s existing documentation workflow. If none is established, choose a format when prompted. Routine checks stay in chat.

- **project-docs** keeps concise Markdown under `docs/`, outside the wiki. It can point to existing wiki pages without changing or rebuilding them.
- **wiki** maintains a browsable Markdown tree and offline HTML reader on request.

Neither skill sets up a new documentation system, migrates content or syncs files automatically.

Use `rule-lean` on its own or alongside other skills for flexible guidance on KISS, YAGNI, DRY, and simplifying relevant code. It does not require a wiki workflow.

Use `rule-plain-ui` on its own or alongside other skills when designing or implementing UI. It keeps text and elements focused on a justifiable UX purpose.

Example requests:

- “Use work-until-grill to implement this autonomously; grill me when a consequential decision needs my input.”
- “Use orchestrate: you write the briefs and review, an implementor agent builds.”

- “Use project-docs to save the offline sync decision.”
- “Use grill-me to clarify this feature, then record our decisions in this project's wiki.”
- “Use grill-form with rule-adhd for a concise interview in Fungi.”
- “Use icon-design to explore an icon for this app; show four directions in grill-form.”
- “Use site-analysis to study example.com and record it in this project's wiki.”
- “Use feature-map to document conversation renaming and its expected outcomes.”
- “Use verify-change to check this fix and record what passed, failed, or remains untested.”
- “Use rule-lean to implement this change and simplify the relevant code.”
- “Use rule-plain-ui to design this settings screen.”

## Separation of responsibilities

`grill-me` runs interviews and summarizes the results independently. `grill-form` presents visual reviews or interview rounds in Fungi. Its Node.js assembler packages prepared HTML and sibling `fungi-ui` assets into an offline bundle. Fungi opens the bundle in a native window, saves drafts and artifacts, and returns submitted feedback. Routine use needs no server, package installation, or per-interview UI development. Bundles and results remain available for reopening.

`grill-form` follows [fungi](skills/fungi/SKILL.md) for availability and completion. [fungi-ui](skills/fungi-ui/SKILL.md) owns reusable components and the `classic`, `paper`, and `paper-dark` themes. A personal `~/.config/fungi-ui/settings.json` setting can override the template theme. Component guidance is for authoring interfaces; prepared workflow callers only supply JSON, assemble, launch, and interpret the result.

Grill-form accepts a JSON input file. Compose a [round](skills/grill-form/assets/round.json) with Markdown, choices, notes, and previews in any order. Visuals get full-width rows. Existing `questions` files still work. Feedback separates final prototype settings from comment-time snapshots, and inline image references resolve to Fungi artifacts. See its [workflow](skills/grill-form/SKILL.md), [authoring guide](skills/grill-form/references/authoring.md), and [reusable visual examples](skills/grill-form/assets/examples.json).

`icon-design` uses App Icons, ktnr's Dribbble shots, and Icon Museum as default references. It calls `visual-spikes` with four icon directions. For an individual installation, keep `icon-design`, `visual-spikes`, `grill-form`, `fungi`, and `fungi-ui` in sibling directories.

`screencap` is deprecated. Its skill, native app and source, completion helpers, tests, references, and earlier mockups are preserved in [archive/screencap](archive/screencap/README.md), outside the active plugin skills and default test suite.

## Project boundary

**Project records belong in the project being developed.** Follow the [project boundaries](references/stack-contract.md#project-boundaries). The plugin installation is never a fallback destination.

## Wiki reader

The reusable builder is [`skills/wiki/assets/_build.mjs`](skills/wiki/assets/_build.mjs). The wiki skill copies it into the target project's wiki. From that project, with Node.js 22 or newer:

```sh
node docs/wiki/_build.mjs
node docs/wiki/_build.mjs --check
```

The builder embeds its dependencies and needs no package installation. Open the generated `index.html` locally. Standard Markdown images display local PNG/JPEG/GIF/WebP attachments inline. Share its `attachments/` directory (or the supported legacy `evidence/` directory) as well so images and linked files remain available. Markdown remains authoritative.

## Development

For explicit changes to the [development wiki](docs/wiki/index.md), track Markdown and supporting evidence. The copied builder and generated HTML are ignored.

Unit and integration tests use Node built-ins and temporary isolated fixtures:

```sh
node --test scripts/*.test.mjs
```

The [Fungi verification setup](docs/wiki/verification/setup.md) covers native workflow checks, the component gallery, themes, and installed-layout checks. Browser smoke drivers are development checks; users run the workflows in Fungi.

See [AGENTS.md](AGENTS.md) for contribution boundaries and validation guidance.

## Attribution

`grill-me` adapts Matt Pocock's interviewing workflow. Its [provenance](skills/grill-me/references/upstream.md) records the upstream revision, and its [MIT license](skills/grill-me/LICENSE) is preserved. The wiki builder preserves the licenses of its bundled dependencies in the source file.

The Fungi workflows preserve their [UI provenance](skills/fungi-ui/references/provenance.md) and [bundled renderer and font licenses](skills/fungi-ui/assets/vendor/README.md).
