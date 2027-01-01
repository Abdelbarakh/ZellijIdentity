# Security policy

This project is an educational IAM lab, not a production identity provider or enforcement gateway. Do not upload sensitive inventories to public deployments or commit raw cloud exports. No cloud credentials are required by the PWA. Run collectors only against accounts you are authorized to inspect. Use least privilege and short-lived credentials. Raw snapshots stay local by default; browser imports are stored locally on the device; clear the workspace when finished, avoid shared devices.

Report vulnerabilities privately through GitHub if available, or open a sanitized issue without secrets. Do not include real tenant IDs, tokens, or user identity details.

## Threat model
Untrusted JSON: schema/size checks and output escaping. Untrusted policy expressions: wildcard-only matching without regular expressions. Privilege grants: default deny, explicit deny precedence, reviewer simulation, expiry and revocation. No actual identity authentication, trusted audit server or production-ready authorization in the workbench. The separate AWS connector uses the existing local AWS CLI session, validates account and role and requires explicit confirmation. It refuses already-existing policy names; concurrent external IAM changes are not locked. Review and remove the policy in AWS IAM if needed.
