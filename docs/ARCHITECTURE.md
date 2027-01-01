# Architecture and workflows

## Runtime
```mermaid
flowchart LR
  A[Responsive PWA] --> E[Shared policy engine]
  B[Node CLI] --> E
  I[Normalized JSON inventory] --> E
  E --> V[Effective permissions]
  E --> S[Risk findings]
  E --> R[Temporary grant workflow]
  R --> L[Session audit]
  C[Cloud CLI collectors] --> D[Raw private snapshots]
  D -. Manual mapping .-> I
```
## Approval flow
```mermaid
stateDiagram-v2
  [*] --> Pending: Request with justification
  Pending --> Approved: Reviewer approves
  Pending --> Denied: Reviewer denies
  Approved --> Expired: TTL reaches deadline
  Approved --> Revoked: Reviewer revokes
```
## Design decisions
- One pure JS engine shared by CLI and PWA prevents drift.
- Explicit deny overrides allow; unmatched requests default to deny.
- The normalized model is intentionally smaller than real AWS/Azure/GCP semantics (no SCPs, conditions, permission boundaries, group inheritance or resource policies).
- Client-side session audit is not tamper-proof; refreshing discards changes. Reviewer is simulated, not authenticated.
- Real cloud commands perform read-only snapshots, never apply permissions. Raw provider policy translation is not implemented.
- Browser deployment contains no secret material; cloud collectors run locally under existing CLI identity.
