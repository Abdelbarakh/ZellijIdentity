# Case study — Identity security
**Problem:** Cloud identities accumulate privileges across environments. Teams need understandable policy decisions and review workflows.
**Solution:** A local first normalized IAM laboratory that evaluates allow and deny policy statements, scans imported or manually created identities for three risk rules, and models temporary grants with expiry and revocation.
**Verification:** Run npm test; see GitHub Actions for platform matrix. No performance numbers or production claims are asserted.
**Limits:** Persistent local workspace, no general cloud enforcement, no identity federation or automatic provider policy normalization. A narrow AWS S3 read-policy connector is available through the authenticated CLI; its behavior is tested with mocks, not a live tenant. Navigation and common operational controls are localized across 11 languages; some detailed messages and documentation remain English.
**Next steps:** Authenticated backend, durable append-only audit, OIDC/Keycloak, native cloud policy adapters, integration test tenants, Open Policy Agent and SCIM.
