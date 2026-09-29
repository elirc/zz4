# Solutions and review

For sequences 4, 2, and 3, the selected stage is sequence 2. Approval creates the decision for that stage, marks it approved, finds sequence 3 as the next pending stage, advances the request, then audits and notifies. With only sequence 4 pending, approval finalizes the request. A historical sequence 1 with status APPROVED is filtered out before order matters.

Duplicate sequence values need a domain decision. Rejecting them during workflow materialization gives a clear invariant and prevents arbitrary reviewers. A stable tie-breaker can be useful for legacy data but hides a malformed workflow. Repository ordering by sequence and ID is deterministic but still does not explain which stage is semantically current. The best review comment asks for a source-of-truth rule and migration behavior.

A two-caller race requires database evidence: conditional stage updates, unique decision constraints, or transaction isolation. This course does not claim those protections. The code review rubric is narrower: pending filtering precedes sorting, lowest sequence is selected, permission still receives that stage, no-pending behavior remains conflict, and downstream calls use the selected ID.

