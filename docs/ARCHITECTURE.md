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
  R --> L[Persistent local audit]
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
- Client-side audit is persisted on-device but is not tamper-proof. Reviewer is a local role label, not authenticated.
- Cloud collectors are read-only; the separate authenticated AWS connector can apply a narrowly scoped S3 read policy to an existing role after preview and confirmation. Raw provider policy translation is not implemented.
- Browser deployment contains no secret material; cloud collectors run locally under existing CLI identity.

## Apply flow
```mermaid
flowchart TD
 A[Choose JSON] --> B[Validate and preview]
 B --> C[Apply inventory]
 C --> D[Persist local workspace]
 E[Generate scoped AWS plan] --> F[Download plan]
 F --> G[CLI preview: account and role]
 G --> H[Explicit confirmation]
 H --> I[Apply inline role policy]
 I --> J[Read back and verify]
```
