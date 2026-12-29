---
name: wiki
description: Create, edit, validate and render Markdown wikis with an offline reader and attachments. Use for requested wiki work or an established wiki workflow.
---
# Wiki

For read-only requests, leave files and builds untouched.

Maintain a browsable Markdown tree and generate a standalone HTML snapshot. Markdown is authoritative. The caller supplies the pages, their meaning, metadata, and when they should change.

## Location and initialization

Resolve the target project from the user's request and workspace before writing. Use its existing wiki location, or `docs/wiki/` in that project by default, following the [project boundaries](../../references/stack-contract.md#project-boundaries). This includes jstack's own development wiki when jstack is the project being developed. Ask for the destination if it cannot be determined.

Read the target project's instructions and inspect existing pages and builder before editing. Preserve local modifications. If the wiki has no builder, copy [assets/_build.mjs](assets/_build.mjs) beside its Markdown. Start a new wiki only when the user chooses it. For a new wiki, also create `index.md` with the caller's title and navigation. Resolve the asset relative to this skill, not the target project. Do not execute the builder in the skill's asset directory: it scans its own directory.

Only create pages and folders needed for the supplied content. Do not prescribe a topic taxonomy or add a workflow to the project's instructions. When upgrading an existing builder, compare it with the asset and preserve intentional customizations; existing Markdown does not need to move.

## Page operations

- Read the home page for navigation, then the requested pages and their relevant links.
- Create or edit topic pages using the supplied content. Keep the home page and affected inbound links current when adding, renaming, or moving pages.
- Use relative `.md` links with optional heading anchors. URL-encode spaces and special characters in paths. Headings use lowercase anchors with punctuation and spaces replaced by hyphens; duplicate headings get numbered suffixes. Build/check validates targets.
- Keep one authoritative copy of content and link to it where needed. Do not rewrite unrelated pages as part of a local edit.

## Markdown and metadata

Plain Markdown works. Optional frontmatter is flat `key: value`, not nested YAML. The presentation keys are `title`, `section`, `updated`, `order`, and `summary`:

- A supplied title must match the first H1; `index.md` supplies the reader's title.
- Section controls navigation grouping; the fallback is the top-level folder.
- Updated is a real `YYYY-MM-DD` date; order is numeric.
- Summary is optional and is not displayed as a decorative subtitle.

Additional metadata keys are rendered as escaped labels and values. Their allowed values and meaning belong to the caller. The reader does not infer a workflow or validate domain-specific states.

Tables, lists, and fenced code work. Raw HTML is sanitized. `search.md` is reserved for the search route. Hidden paths, symlinks, and dependency directories are skipped.

## Attachments

Place local attachments under `attachments/`. Existing `evidence/` directories are also supported. Link files with ordinary relative Markdown links. Standard Markdown image syntax displays local PNG/JPEG/GIF/WebP attachments inline with responsive sizing and alt text. Images use the same path validation and hashing as linked attachments; remote images, SVG, and data URLs are not supported. Supported linked formats are PNG/JPEG/GIF/WebP, MP4/WebM, PDF, TXT/LOG, JSON, and CSV.

The builder checks local files, rejects symlinks and paths outside the attachment directories, and fingerprints content with SHA-256. Changed attachments require a rebuild. HTTP(S) links are allowed but their contents and availability are not checked. Linked attachments open separately; inline images load from local files. Share the attachment directories alongside the HTML to preserve both links and images.

## Build and hand off

From the target project, adapting paths to its wiki location:

```sh
node docs/wiki/_build.mjs
node docs/wiki/_build.mjs --check
```

Node.js 22+ is the only prerequisite. The builder includes its parser, sanitizer, reader, styles, and third-party licenses. No package installation, package files, server, CDN, or separate build configuration is needed for wiki operations. Preserve bundled licenses.

Never edit generated `index.html` directly. Rebuild after changing Markdown, attachments, or the reader. Refreshing the browser alone does not load source edits. Open the generated HTML locally; it needs no network or folder selection. Share the HTML for reading, plus attachments when linked, or Markdown and builder for editing.

Keep the lean reader UI focused on navigation, content, metadata, and useful controls. Changes to the reader belong in the asset's named `template`, `css`, and `js` constants. Report the wiki location and structural check outcome; a successful build establishes document integrity only.
