<div align="center">
  <img src="docs/logo.svg" width="104" alt="ZellijIdentity geometric key mosaic"/>
  <h1>ZellijIdentity</h1>
  <p><strong>Trust is a decision.</strong><br>Identity security engineering workbench</p>
  <a href="https://abdelbarakh.github.io/ZellijIdentity/">Open workbench</a> · <a href="docs/ARCHITECTURE.md">Architecture</a> · <a href="docs/CASE_STUDY.md">Case study</a> · <a href="SECURITY.md">Security</a>
  <p><img src="https://github.com/Abdelbarakh/ZellijIdentity/actions/workflows/quality.yml/badge.svg" alt="Engineering quality workflow"/> <img src="https://img.shields.io/badge/license-MIT-437555" alt="MIT license"/></p>
</div>

## What works
| Capability | Implementation |
|---|---|
| Inventory | Normalized AWS, Azure, GCP and local identity records, JSON import/export |
| Effective access | Shared policy evaluation engine with wildcard matching; explicit and default deny |
| Risk scanning | Missing MFA, inactive identities retaining roles, unrestricted wildcard grants |
| JIT lab | Request, approve, deny, expire, revoke; session audit |
| Permission map | Identity-to-role relationships in interactive workbench |
| Cloud collectors | Read-only raw IAM snapshots via AWS CLI, Azure CLI, Google Cloud CLI (requires user-configured authorization) |
| Portability | Browser PWA, Node CLI, Docker container; desktop and mobile browsers |
| Internationalization | 11 navigation and core control languages, Arabic RTL, light/dark theme |

## Quick start
Requires Node.js 22+ for CLI and tests, Python 3 for local static server.
```bash
npm test
node cli.mjs scan
node cli.mjs simulate omar storage:write project/private/payroll
npm start
```
Open http://localhost:8080. A denied CLI evaluation exits with status 2. Docker alternative: `docker compose up --build`.

## Read-only cloud snapshots
Configure the official CLI and a least-privilege read-only identity yourself. Snapshots can contain sensitive data: save outside the repo.
```bash
python connectors/collect.py aws --output /tmp/aws-iam.json
python connectors/collect.py azure --output /tmp/azure-iam.json
python connectors/collect.py gcp --project YOUR_PROJECT --output /tmp/gcp-iam.json
```
These are raw provider reports, not the normalized import format. No provider account has been connected or tested. Example normalized inventory: `node cli.mjs inventory`.

## Platform support
| Platform | Method |
|---|---|
| Linux, Windows, macOS | Browser/PWA and Node CLI |
| Android, iOS | Responsive browser; add to home screen where supported |
| Docker | Static workbench container |
No separately compiled mobile or desktop binaries. Offline PWA requires first online visit.

## Engineering
- HTML/CSS, ES modules, Node.js built-in test runner, Python stdlib
- GitHub Actions matrix across Linux, macOS, Windows; deployment workflow
- Terraform example generates least-privilege S3 policy JSON, does not create resources
- [Architecture and flow diagrams](docs/ARCHITECTURE.md) · [Threat model](SECURITY.md)
- [Case study and limitations](docs/CASE_STUDY.md)

## License
MIT. This is a sandbox and policy analysis teaching tool, not a production IAM enforcement service.
