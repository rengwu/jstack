---
name: maintain-verification
description: Audit and repair drift in a project's feature map, verification setup, and drivers by comparing source with live behavior. Use for requested verification maintenance or demonstrated stale recipes; report product regressions separately.
---
# Maintain verification

Follow the [documentation rules](../../references/stack-contract.md#documentation). Locate existing feature records, setup and recent checks. If missing, report the gap and check a small real workflow within scope.

## Check the requested scope

For a periodic audit, cover the mapped features; for a targeted stale recipe, check that feature and affected shared tooling. Compare available records with the product and inspect relevant source changes for missing or renamed entry points, prerequisites, flags, selectors, or expected behavior.

Check source findings by exercising the live app with the same build-identity and evidence discipline as `verify-change`. A source-only review cannot establish a working recipe. Group compatible checks to reduce setup work, but use one driver owner for a shared instance. Record blocked paths explicitly; don't turn incomplete coverage into a clean audit.

## Classify before editing

- **Documentation drift:** identify the correction from the supporting decision and live observation. Apply it only within the requested edit scope.
- **Harness gap:** the app works but the recipe or driver cannot exercise it. Repair the verification tooling and re-run the repaired path before calling it usable.
- **Product regression:** observed behavior contradicts the accepted expectation. Preserve the expectation and report the failure. Do not adjust the map to make the app pass.
- **Unclear intent:** source and records disagree without an accepted decision. Record the open question; don't choose a new product requirement during maintenance.

Limit edits to authorized verification tooling and records. Preserve historical reports. Product changes, commits and publishing require separate authorization.

For a requested audit, document repairs, findings, blockers and untested paths using the established project workflow. If none exists, ask which format to use. Follow project checks for updated records. Claim clean coverage only for completed checks without drift or failures.
