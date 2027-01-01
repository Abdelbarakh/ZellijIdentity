<div align="center">
<img src="../logo.svg" width="104" alt="ZellijIdentity"/>
<h1>ZellijIdentity</h1>
<p>Arbeitsumgebung für Cloud-IAM und Identitätssicherheit</p>
</div>

[English](../../README.md) · [Deutsch](README.de.md) · [العربية](README.ar.md) · [Français](README.fr.md) · [Español](README.es.md) · [Português](README.pt.md) · [中文](README.zh.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [हिन्दी](README.hi.md) · [Türkçe](README.tr.md)

ZellijIdentity analysiert normalisierte Identitätsdaten für AWS, Azure und GCP. Die lokale Laborumgebung benötigt keine Cloud-Zugangsdaten.

- [Web](https://abdelbarakh.github.io/ZellijIdentity/) · [GitHub Releases](https://github.com/Abdelbarakh/ZellijIdentity/releases) · [CI/CD](https://github.com/Abdelbarakh/ZellijIdentity/actions/workflows/distribution.yml)
- [Architecture / Flow diagrams](../ARCHITECTURE.md) · [Case study](../CASE_STUDY.md) · [Security](../../SECURITY.md)

## Funktionen

Identitätsbestand und JSON-Import/-Export; Richtliniensimulation mit Vorrang expliziter Verweigerungen; Risikoprüfung für fehlende MFA, inaktive Identitäten und Wildcard-Berechtigungen; zeitlich begrenzte Freigaben, Widerruf und Sitzungs-Audit.

## Installation

Windows: EXE; macOS (Intel/Apple Silicon): DMG; Linux: AppImage; Android: Entwicklungs-APK; Web und iOS: PWA; CLI: Node.js 22+. Installationsdateien werden erst nach erfolgreichem CI-Build veröffentlicht.

[Platform build & setup](../PLATFORMS.md)

## Schnellstart

```bash
npm test
node cli.mjs scan --inventory docs/example-inventory.json
node cli.mjs simulate omar storage:write project/private/payroll --inventory docs/example-inventory.json
npm start
```

http://localhost:8080

## Entwicklungsstand und Grenzen

Änderungen werden nach Anwenden lokal gespeichert. Eine begrenzte AWS-S3-Leserichtlinie kann über die authentifizierte CLI angewendet werden. Azure und GCP bleiben nur lesend; keine automatische Normalisierung oder Produktionsauthentifizierung. Desktop-Pakete sind unsigniert; Android ist debug-signiert. [AWS apply](../../README.md#authenticated-aws-apply).

## Lizenz

[Apache License 2.0](../../LICENSE) · [NOTICE](../../NOTICE)
