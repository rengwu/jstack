# Compose a round

Write `title`, optional `projectName`, and an ordered `blocks` array. A string is Markdown. Mix prose and controls freely, including inside a question. The [assembler](../SKILL.md#present-the-form) validates the JSON before creating a bundle.

```json
{
  "title": "Round 1 — Organization",
  "blocks": [
    "You save a type specimen for **two projects**. Later you annotate it in one.",
    {
      "type": "question", "id": "membership",
      "prompt": "Should the other project see those notes?",
      "blocks": [
        "This also affects what happens when you fix a broken link.",
        {"type": "choices", "options": ["A. Share one reference", "B. Keep separate copies"]},
        "I'd pick **A** so a single edit fixes the link everywhere.",
        {"type": "notes", "label": "Any exceptions?"}
      ]
    },
    {"type": "choices", "id": "depth", "prompt": "How deep should collections go?",
     "options": ["Flat list", "Two levels", "Unlimited nesting"], "minWidth": 200}
  ]
}
```

See a [complete round](../assets/round.json) with a tree, side-by-side questions and an open response. Use any number of questions and options.

## Pieces

| Block | How it works |
| --- | --- |
| `"Markdown"` or `{"type":"markdown","text":"…"}` | Paragraphs, emphasis, lists, tables, fenced code, ASCII trees, Mermaid diagrams and inline raster data images. Raw HTML appears as text. |
| `{"type":"heading","text":"…" }` or `{"type":"divider"}` | Group related decisions. Markdown headings also work. |
| `{"type":"stack","blocks":[…]}` | Keep a sequence together, for example as one column. |
| `{"type":"columns","blocks":[…]}` | Place children side by side when they fit. Optional `minWidth` in pixels defaults to 320 per child. Visuals take a full row even in nested groups. |
| `{"type":"visual","html":"…","label":"…"}` | Show an illustration anywhere without collecting an answer or saving state. Label is optional. |
| `{"type":"question","prompt":"…","blocks":[…]}` | Group controls into one answer. Add prose and illustrations around them in any order. |

**Answer controls** work inside a question. For a standalone control, put the `prompt` and any question fields directly on it.

- `{"type":"choices","options":["A","B"]}` gives radios. Use `"selection":"multiple"` for checkboxes. Options can also be objects with `id`, `label`, optional `preview` and optional `recommendation` explaining a suggested option. Nothing is preselected. For short text options set `minWidth` in pixels to let them share a row. Add `"other":true` and a notes block in the same question to offer “Something else”. It needs an explanation and can accompany other checkboxes.
- `{"type":"notes","label":"What would you change?"}` adds free text and pasted images. The label is optional. `compact` defaults to true with choices and false otherwise.
- `{"type":"preview","html":"…"}` collects interactive state and region comments. It can share an answer with choices and notes. A preview on an option selects or toggles that option instead.

Each question needs a plain-text `prompt` and at least one control. Use each control type once per answer. To collect independent answers, put separate questions in the same stack or columns. A round needs at least one answerable item. Explanations, groups and illustrations create no extra answers.

Optional question fields are `id`, `number` (positive, unique, displays a prefix), and `required:true` for feedback necessary to proceed. IDs default to `q1`, `q2`, etc. by question number. Use stable IDs for follow-ups. IDs start with a letter or digit and contain letters, digits, `_` or `-`. The ID `other` is reserved.

## Space for visuals

Forms with previews, diagrams, images or tables can use up to 1440 px. Each preview gets a full row and defaults to 520 px tall. Use separate option previews for alternatives, including when explaining a comparison in prose. Show controls and text at their intended size. Set `height` to fit the actual design. For a fixed desktop layout, set `minWidth` to the smallest usable canvas width. A narrower window scrolls within that preview. For responsive designs omit `minWidth`.

```json
{
  "type": "preview", "id": "review", "prompt": "What needs changing in the sidebar?",
  "minWidth": 960, "height": 640,
  "html": "<style>body{margin:0;display:grid;grid-template-columns:260px 1fr;font:16px system-ui}nav,main{padding:24px}nav{background:#eee;min-height:100vh}</style><nav>Collections<hr>Design<br>Research</nav><main>Website redesign</main>"
}
```

Use the same sizing and HTML fields for `visual` and for an option's `preview` object. Include the frame's styles. Inline SVG and raster data URLs work. The sandbox blocks external resources, requests and nested frames. For Markdown diagrams omit configuration directives, links, external images and custom icons. Unsupported diagrams retain their source.

For interactive previews, optionally set `state` to a JSON object. Read `window.fungiPreview.state` and call `window.fungiPreview.setState({...})` with the complete state when a meaningful value changes. DOM changes alone do not persist. The `window.grill` alias still works. See [visual examples](../assets/examples.json) for selectable previews and stateful controls.

## Compatibility and results

Existing `{title, questions:[…]}` files still work. Use either `questions` or `blocks` per file. Each legacy item needs a `prompt`, Markdown `context`, or `preview`. Optional `recommendation`, `selection`, `options`, `id`, `number` and `required` retain their meanings. This shorthand automatically numbers questions, adds notes and includes “Something else” with choices.

Both formats return [grill-form/v2 answers](../SKILL.md#interpret-the-feedback) in reading order. Feedback can be a choice, notes, a comment or changed preview state. Partial feedback is fine unless a required item is missing. A blank form cannot submit. Drafts restore selections and compatible v1 scalar choices. Unknown schemas, changed selection modes, duplicate IDs and unavailable choices fail explicitly.

Notes and comments accept pasted PNG, JPEG, GIF and WebP images as numbered chips. Fungi's JSON and artifact byte budgets apply, including retained artifacts. Only “Draft saved” confirms persistence. A rejected save preserves the editor and last acknowledged draft. Reduce the payload or split the round when needed.
