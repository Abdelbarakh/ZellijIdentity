<div align="center">
  <img src="docs/logo.svg" width="104" alt="ZellijIdentity geometric key mosaic"/>
  <h1>ZellijIdentity</h1>
  <p><strong>Trust is a decision.</strong><br>Identity security engineering workbench</p>
  <a href="https://abdelbarakh.github.io/ZellijIdentity/">Open workbench</a> · <a href="docs/ARCHITECTURE.md">Architecture</a> · <a href="docs/CASE_STUDY.md">Case study</a> · <a href="SECURITY.md">Security</a>
  <p><img src="https://github.com/Abdelbarakh/ZellijIdentity/actions/workflows/quality.yml/badge.svg" alt="Engineering quality workflow"/> <img src="https://img.shields.io/badge/license-Apache--2.0-437555" alt="Apache-2.0 license"/></p>
</div>

**Languages:** English · [Deutsch](docs/locales/README.de.md) · [العربية](docs/locales/README.ar.md) · [Français](docs/locales/README.fr.md) · [Español](docs/locales/README.es.md) · [Português](docs/locales/README.pt.md) · [中文](docs/locales/README.zh.md) · [日本語](docs/locales/README.ja.md) · [한국어](docs/locales/README.ko.md) · [हिन्दी](docs/locales/README.hi.md) · [Türkçe](docs/locales/README.tr.md)

## What works
| Capability | Implementation |
|---|---|
| Inventory | Normalized AWS, Azure, GCP and local identity records, JSON import/export |
| Effective access | Shared policy evaluation engine with wildcard matching; explicit and default deny |
| Risk scanning | Missing MFA, inactive identities retaining roles, unrestricted wildcard grants |
| Local access review | Request, approve, deny, expire, revoke; persistent local audit |
| Permission map | Identity-to-role relationships in interactive workbench |
| Cloud collectors | Read-only raw IAM snapshots via AWS CLI, Azure CLI, Google Cloud CLI (requires user-configured authorization) |
| Portability | Browser PWA, Node CLI, Docker container, Electron desktop and Android wrapper source |
| Internationalization | 11 navigation and core control languages, Arabic RTL, light/dark theme |

## Quick start
Requires Node.js 22+ for CLI and tests, Python 3 for local static server.
```bash
npm test
node cli.mjs scan --inventory docs/example-inventory.json
node cli.mjs simulate omar storage:write project/private/payroll --inventory docs/example-inventory.json
npm start
```
Open http://localhost:8080. A denied CLI evaluation exits with status 2. Docker alternative: `docker compose up --build`.

## Apply real workspace changes
Open the workbench, choose a normalized JSON inventory, review the record counts, and press **Apply inventory**. The app starts empty; the inventory, role/identity edits and approvals are saved on this device. Existing inventory replacement resets local access requests. Export before replacing or clearing. The workbench evaluates its own normalized policy model, not cloud-provider enforcement.

## Authenticated AWS apply
The Cloud apply tab generates an AWS-native S3 GetObject policy scoped to a single bucket folder and existing IAM role. Download the plan and use the CLI on a trusted machine with an authorized AWS CLI session:
```bash
node cli.mjs cloud preview aws-plan.json
node cli.mjs cloud apply aws-plan.json "APPLY YOUR_ACCOUNT_ID YOUR_ROLE_NAME"
```
Replace the placeholders with the actual account and role. Preview authenticates and checks the account, role and absence of the named inline policy; apply adds the policy and reads it back. No live AWS account was used in testing. Use only a role you administer; this does not guarantee effective S3 access (other AWS policy layers may restrict it). Web/Android never accept cloud credentials or perform direct provider writes. Azure and GCP remain read-only collectors.

## Read-only cloud snapshots
Configure the official CLI and a least-privilege read-only identity yourself. Snapshots can contain sensitive data: save outside the repo.
```bash
python connectors/collect.py aws --output /tmp/aws-iam.json
python connectors/collect.py azure --output /tmp/azure-iam.json
python connectors/collect.py gcp --project YOUR_PROJECT --output /tmp/gcp-iam.json
```
These are raw provider reports, not the normalized import format. No provider account has been connected or tested. Example normalized inventory: [example-inventory.json](docs/example-inventory.json).

## Platform editions

| Edition | Distribution |
|---|---|
| Windows x64 | NSIS installer (.exe) |
| macOS Intel / Apple Silicon | Disk image (.dmg) |
| Linux x64 | AppImage |
| Android | Development APK |
| Web / iOS | Browser and installable PWA |
| CLI | Node.js package (.tgz) |

[Releases](https://github.com/Abdelbarakh/ZellijIdentity/releases) · [Platform build status](https://github.com/Abdelbarakh/ZellijIdentity/actions/workflows/distribution.yml) · [Installation and limitations](docs/PLATFORMS.md).

Desktop and Android installers require a successful CI build before download. Desktop packages are unsigned; Android APK is debug-signed. iOS remains PWA only.

## Engineering
- HTML/CSS, ES modules, Node.js built-in test runner, Python stdlib
- GitHub Actions matrix across Linux, macOS, Windows; deployment workflow
- Terraform example generates least-privilege S3 policy JSON, does not create resources
- [Architecture and flow diagrams](docs/ARCHITECTURE.md) · [Threat model](SECURITY.md)
- [Case study and limitations](docs/CASE_STUDY.md)

## License
Apache License 2.0. This is a local IAM workbench with a narrowly scoped AWS connector, not a production IAM enforcement service.
