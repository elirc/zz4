# Concepts: collection order versus workflow order

Array order is an implementation detail; `sequence` is the workflow rule. A request can have pending stage 3 before pending stage 1 in memory because of database ordering, fixture construction, or an include transformation. If the service uses `find`, it converts an accidental representation detail into an authorization and state-transition decision. Sorting the filtered pending set by sequence makes the domain rule explicit.

The guard is deliberately before `canActOnStage` and before the transaction. Choosing the wrong stage could either reject the correct reviewer or let a later reviewer act early. The staged code does not change permissions: `canActOnStage` still decides whether the actor matches the selected stage. It only ensures that the stage passed to that helper is the current one.

Ordering alone is not idempotency. Two requests can still decide the same stage concurrently unless the database update and decision creation enforce an appropriate condition. The check also does not validate that sequence values are unique or contiguous. Those are schema and workflow-materialization concerns. A senior review should keep each guarantee attached to the layer that can actually prove it.

