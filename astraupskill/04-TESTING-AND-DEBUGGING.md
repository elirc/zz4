# Testing and debugging

A weak test would sort its fixture before calling the service and therefore never detect the original bug. The runtime lab intentionally supplies the stages in reverse sequence order. It observes the first decision payload and the stage ID passed to `markStageApproved`, which catches a wrong current-stage choice even if all later collaborators succeed.

The loader runs actual TypeScript with VM modules. Collaborators are doubles because Prisma, Next, and the full dependency tree are unavailable for this focused check. Real guards, permissions and errors load from production files. An EMPLOYEE is refused by capability, and SECURITY is refused by assignment to the MANAGER stage. Session lookup and navigation are unused adapters; authentication is not tested.

When debugging a failure, print the pending sequence list immediately before selection, the selected ID, and the decision stage ID. If the first value is `[3,2,1]` but the decision is `stage-2`, the old `find` behavior is still present. If selection is correct but advancement is wrong, inspect whether next-stage selection also uses the sorted pending collection. If a test claims final approval unexpectedly, check whether it accidentally supplied only one pending stage.

