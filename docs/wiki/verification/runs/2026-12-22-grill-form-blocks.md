---
title: Grill-form composition and visual space
section: Verification
updated: 2026-12-22
result: Passed
---
# Grill-form composition and visual space

## Scope and build

For [FEAT-fungi-workflows](../../features/fungi-workflows.md), verify that authors can interleave explanations and controls, give detailed visuals room, and retain feedback across reopening. The uncommitted build is based on `4112030cf9f6c600acd69cb523c251ba4b89acb5`. The [manifest](../../evidence/2026-12-22-grill-form-blocks/manifest.json) records the tested file hashes, runtime and browser versions.

Follow [setup](../setup.md). The native drivers used isolated temporary state, synthetic fixtures, delivery through `wait` and no conversation callback. The two grill runs used the same assertions, once per input format. Browser drivers ran headless Helium through the installed Playwright runtime with a temporary Puppeteer API adapter. Local fixture servers supplied the bundles and a test double provided the Fungi bridge. External requests were blocked.

## Results

| Scenario | Expected | Observed | Result | Evidence |
| --- | --- | --- | --- | --- |
| Model and transport | Stable answer order, no hidden inputs, malformed blocks rejected | 46 tests passed, including nested questions across columns, draft restoration and invalid block combinations | Passed | [Tests](../../evidence/2026-12-22-grill-form-blocks/tests.log) |
| Reading order and layout | Prose can follow choices, columns adapt to the window | The sample kept its explanation after the choices and its tree above them in the next question. Two columns became one at 420 px. Restored answers submitted in input order. | Passed | [Desktop](../../evidence/2026-12-22-grill-form-blocks/round-desktop.png), [narrow](../../evidence/2026-12-22-grill-form-blocks/round-narrow.png) |
| Visual space | Designs span columns and keep their requested minimum width | Illustration, main preview and choice preview exceeded 1100 px at 1200 px. At 420 px each canvas retained 960 px, with local scrolling and no page overflow. | Passed | [Assertions](../../evidence/2026-12-22-grill-form-blocks/grill-browser.json), [desktop](../../evidence/2026-12-22-grill-form-blocks/wide-desktop.png), [narrow](../../evidence/2026-12-22-grill-form-blocks/wide-narrow.png) |
| Native persistence | Both inputs cancel, reopen and submit v2 feedback | Both retained selections, a PNG, 21 region comments, separate comment and final states, and untouched answers across 12 questions | Passed | [Blocks](../../evidence/2026-12-22-grill-form-blocks/blocks-native.json), [questions](../../evidence/2026-12-22-grill-form-blocks/questions-native.json), [PNG](../../evidence/2026-12-22-grill-form-blocks/note.png) |
| Theme and component compatibility | Existing themes and shared controls still work | All nine browser page and theme combinations passed, as did native theme loading and the gallery interaction check | Passed | [Themes](../../evidence/2026-12-22-grill-form-blocks/themes.json), [native](../../evidence/2026-12-22-grill-form-blocks/native-themes.json), [gallery](../../evidence/2026-12-22-grill-form-blocks/gallery.json) |

## Limits

The [packaging checks](../../evidence/2026-12-22-grill-form-blocks/validation.log) covered 20 skill headers, local paths and manifest fields. The installed plugin-creator lacked its full manifest validator. Its name check and direct field checks were used. The existing single-string default prompt differs from the array in the creator guide and matches several installed plugins. Both sample inputs assembled in an isolated copy containing grill-form and its two Fungi dependencies.

These checks do not establish how every host delivers callbacks or how well authors size arbitrary content. The installed Fungi CLI used its default window size. The recorded 1200 px and 420 px dimensions are browser fixtures. Synthetic sessions and generated bundles remain outside the repository for reopening.
