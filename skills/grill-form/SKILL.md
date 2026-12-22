---
name: grill-form
description: Run batched decision interviews and visual reviews, then interpret the feedback. Use when the user requests grill-form or a grill form through Fungi.
---
# Grill form

Read and follow [fungi](../fungi/SKILL.md) for availability, presentation, and response collection before preparing a round.

## Prepare the round

Establish what the user needs to decide or review. For decision interviews, use [grill-me](../grill-me/SKILL.md) and [plan](../plan/SKILL.md) when available; otherwise ask consequential unresolved questions and recommend an answer when useful. For design critique, show the design and invite open feedback. Reuse settled context.

Write a UTF-8 JSON file in a unique temporary directory. Use the [authoring guide](references/authoring.md) to compose `blocks`. Write the round as you would explain it in conversation. Put Markdown, examples, diagrams, recommendations and controls wherever they help. A quick choice can stand alone. A harder question might need a scenario before the options and your reasoning afterward. Include notes where an explanation or alternative would help.

Give visuals room. Show each detailed design at a readable size in its own preview. For comparisons, attach one preview to each labeled option. Use a height that fits the content and a minimum width for fixed layouts. Avoid shrinking entire windows into thumbnails or packing several alternatives into one frame.

## Present the form

Run the prepared [assembler](scripts/assemble.mjs) with Node.js 22+ and the installed `fungi-ui` sibling. It supplies the components and page.

```sh
node /absolute/path/to/grill-form/scripts/assemble.mjs --input /absolute/path/to/round.json
```

Use the returned paths and the delivery mode and tool settings chosen above.

```sh
fungi open /returned/bundle/form.html --input /returned/bundle/input.json --delivery DELIVERY_MODE
```

Keep the returned bundle for the session and reopening. If the CLI supports window sizing, prefer 1440 × 960 for detailed visual reviews and 1200 × 900 for other rounds unless the user requests another size.

## Interpret the feedback

For a submitted result, accept `data.schema: grill-form/v2` or retained `grill-form/v1` results. If the schema is unrecognized, preserve the result and report incompatibility before interpreting it.

`data.answers` includes the original question, `selection`, every selected ID in `choiceIds` and matching label in `choices`, notes, `status`, final prototype `states`, and comments. Answers follow question order through the layout. Match them to the input by `questionId` for the surrounding context. Read all selections in option order. Retained v1 results use scalar `choiceId`/`choice` instead. Compatible v1 drafts restore into the new format. A comment’s `state` is its own captured view; it may differ from final `states`. `status: untouched` is unresolved, never approval. Images use inline `[Image #N]` references and `artifact` keys; preserve their positions when interpreting the notes.

## Continue the work

Distinguish submitted feedback from accepted decisions. Record accepted outcomes and important open questions in the target project’s existing notes, with relevant evidence. Do not create a wiki just to run a form.

Use another round when consequential questions remain; otherwise continue the original task. A changed sample or preview setting is feedback, not automatically a request to change the product.
