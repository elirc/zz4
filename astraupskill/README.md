# zz4 approval queue integrity

This course studies the approval service boundary where a submitted request is reduced to its current pending stage. The original implementation used `request.stages.find`, so it trusted the array order returned by a repository or fixture. A later pending stage could therefore be selected before an earlier stage when the array was unsorted. The staged change filters pending rows and sorts them by their domain sequence before selecting the first row. That choice keeps authorization and mutation aligned with workflow order.

The source is [approvalService.ts](../zz4/src/services/approvalService.ts), and the exact pre-change source is preserved at [snapshots/src/services/approvalService.ts](../zz4/astraupskill/snapshots/src/services/approvalService.ts). The executable lab [approval-stage-order.test.mjs](../zz4/tests/approval-stage-order.test.mjs) loads the actual service and passes pending stages in reverse order. It checks the decision stage, approval update, advancement, audit, notification, and the no-pending conflict. The loader and test use explicit collaborator doubles; no claim is made about Prisma commit behavior or concurrent workers.

Read the map and concepts chapters before the worked change. Practice asks you to predict transitions and malformed sequence policy; solutions provide review criteria. The trace and verification chapters separate service ordering evidence from persistence limits. A future integration test should exercise real materialized stages and conditional writes.

