# Codebase map

`src/services/approvalService.ts` coordinates the review operation. It checks the decision permission, loads the request, requires `SUBMITTED`, chooses a pending stage, verifies the actor through `canActOnStage`, and then enters a Prisma transaction. Inside that transaction it creates a decision, marks the stage approved or rejected, advances the request to the next pending sequence or finalizes it, records an audit event, and enqueues a notification.

`src/repositories/approvalRepository.ts` persists stage decisions and status changes. `requestRepository` owns request lookup, current-stage advancement, and finalization. The important data contract is that stage sequence is domain order while the array returned by `findById` is only a collection. Nothing in the repository contract promises that collection order is sequence order. The service must therefore establish the order before mutation.

The staged test uses actual service bytes and injects the database transaction, request repository, approval repository, audit and notification boundaries; real guards, permissions and errors execute. It records the selected stage ID. It does not copy the stage-selection algorithm into a helper, and it does not open a real database. The snapshot makes the ordering correction reviewable.

