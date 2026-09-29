# Worked change

Before, the service selected the first pending element:

```ts
const pendingStage = request.stages.find((stage) => stage.status === "PENDING");
```

After, it establishes workflow order:

```ts
const pendingStages = request.stages
  .filter((stage) => stage.status === "PENDING")
  .sort((left, right) => left.sequence - right.sequence);
const pendingStage = pendingStages[0];
// Later, approval also uses this sorted collection:
const nextStage = pendingStages.find(stage => stage.sequence > pendingStage.sequence);
```

The rest of the transaction remains intact. In the lab, the request stages arrive as sequences 3, 2 and 1. The actual service calls `createDecision` with `stage-1`, marks that stage approved, advances the request, records audit, and enqueues notification. If the pending array is empty, the existing `ConflictError` is raised before a transaction starts. The assertion checks call records rather than merely checking the returned `{action}` object, because a successful response could hide a wrong stage mutation.

This is a bounded correctness fix. It does not rewrite materialized stages, change approval roles, or add a database lock. Those changes would need separate product and persistence evidence.

