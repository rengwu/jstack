---
name: verify-change
description: Verify a change against the running product and report build-specific outcomes and evidence. Use when behavioral verification is requested or needed for an authorized implementation task.
---
# Verify a change

Follow the [documentation rules](../../references/stack-contract.md#documentation). Read relevant feature records and setup if available. Derive missing checks from the requirements and product. Verification alone does not authorize product changes or shipping.

## Prepare a bounded check

Identify the requested change and affected user behavior. Select scenarios based on the diff, requirements, entry points, and relevant cancel/error/persistence paths. State the selected scope and gaps; don't require a full regression sweep for every edit. For a bug fix, reproduce on the baseline where practical, then exercise the same scenario on the changed build.

Discover existing browser, desktop, CLI, API or test drivers. Establish launch, readiness, build identity, isolation, fixture and cleanup steps. Execute new helpers to verify them. Prefer existing tools. Update setup documentation only within requested scope.

## Exercise and observe

1. Start or identify the intended instance. Check the build and revision, required account state, and ownership of ports/data. Don't let simultaneous runs drive the same mutable instance.
2. Establish known initial state. Drive real user entry points. Internal setters and mocked bypasses cannot prove the path they skip; seed setup state only outside the behavior under test.
3. Wait for observable completion. Capture the trigger and outcome, plus underlying effects where relevant: persistence, network requests, file contents, or state after reopening. Screenshots alone do not prove invisible side effects.
4. On failure, diagnose whether it is the app, tooling, or environment. Recheck health and reset after a surprising state. Fix and retry within the enclosing task's authorization; stop dependent checks when a missing prerequisite or repeated failure prevents useful progress. Explain which checks remain untested and why.
5. Capture observations and tested revision before cleanup. Keep working evidence temporary unless the report needs it. Preserve supporting evidence and remove only resources the run created. Exclude credentials and private data.

## Report the outcome

For explicitly requested verification, save the results using the project's established reporting workflow. If none exists, ask which format to use. For routine implementation checks, report in chat unless the user asks for a record.

Describe what passed, failed or went untested, with observations, tested build, evidence and limits. Use the project's own checks for saved reports. A passing result applies only to the tested scope. Claim independent review only if a separate verifier performed it.
