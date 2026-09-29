# Practice

Starter: Given pending stages with sequences 4, 2, and 3, predict which stage is selected and list the calls that follow an APPROVE action when another pending stage remains. Then repeat with only sequence 4 pending and predict whether the request advances or finalizes.

Intermediate: Modify the lab fixture so a non-pending stage with sequence 1 appears before pending sequence 2. Explain why filtering must happen before sorting and why sorting all stages could select a historical row. Add a test that the non-pending row is never passed to `createDecision`.

Advanced: Propose behavior for duplicate pending sequence values. Should materialization reject them, should the service use a stable tie-breaker, or should the repository order by ID? State the user-visible risk of each choice. Do not silently invent a tie-break rule in the course code.

Review exercise: model two decision calls against the same request and describe the missing concurrency guarantee. Identify which assertion belongs in a provider-backed test, and which call ordering is already proven by this VM lab.

