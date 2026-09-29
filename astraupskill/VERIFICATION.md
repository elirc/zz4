# Verification

Executed command:

```text
node --experimental-vm-modules --test tests/approval-stage-order.test.mjs
```

Four tests passed. The first loaded actual `src/services/approvalService.ts` with unsorted pending stages and verified that sequence 1 received the decision and approval call, followed by advancement, audit, and notification. The second removed all pending stages and verified rejection before the transaction. The test and portable loader are [approval-stage-order.test.mjs](../zz4/tests/approval-stage-order.test.mjs) and [load-typescript.mjs](../zz4/tests/helpers/load-typescript.mjs).

The check uses explicit collaborator doubles for database, request repository, approval repository, audit and notification boundaries. It does not execute Prisma, Next route handlers, native Vitest, or concurrent decisions. It therefore supports ordering and service call sequencing, not transaction durability or database uniqueness. The exact pre-change service is preserved in [snapshots/src/services/approvalService.ts](../zz4/astraupskill/snapshots/src/services/approvalService.ts), and the staged change is intentionally limited to selecting and advancing through pending stages in sequence order.

Astra review extension: both the current stage and next stage now use pending stages sorted by sequence. The three-stage shuffled fixture checks advancement to sequence2, not3. Four cases load real permissions, guards and domain errors; session lookup, navigation and persistence remain adapters. Run from the nested zz4 directory. Duplicate sequence policy and stale reads before the transaction remain outside this fix.

## Astra execution evidence

The captured focused production-source suite executed 4 tests: all passed, zero failed and zero skipped. Read the [captured output](evidence/crud-b07-astra-runtime.log) and [exact command and limits](evidence/results.json). Earlier check records remain preserved in the workspace.
