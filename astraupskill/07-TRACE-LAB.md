# Trace lab

| Step | State | Expected trace |
| --- | --- | --- |
| 1 | request is SUBMITTED; stages arrive `[3 PENDING, 2 PENDING, 1 PENDING]` | service passes status check |
| 2 | filter pending | all three rows remain |
| 3 | sort by sequence | order becomes 1, 2, 3 |
| 4 | select first | `pendingStage.id = stage-1` |
| 5 | actor matches stage | transaction begins |
| 6 | APPROVE | decision and `markStageApproved(stage-1)` |
| 7 | stage 2 remains pending | `advanceCurrentStage` runs |
| 8 | collaborators complete | audit and notification use request/stage context |
| 9 | no pending rows | conflict before transaction |

Use the trace to distinguish selection from persistence. A correct stage ID at step 4 does not prove the database committed the decision. Conversely, a final response with action APPROVE does not prove the correct stage was changed. The test observes the decision and approval collaborator arguments, so it supports the service-level selection claim. It cannot observe locks, commit, rollback, notification delivery, or a second worker acting concurrently. Mark those boundaries explicitly in any incident report.

