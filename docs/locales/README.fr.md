<div align="center">
<img src="../logo.svg" width="104" alt="ZellijIdentity"/>
<h1>ZellijIdentity</h1>
<p>Atelier de gestion des identités et des accès cloud</p>
</div>

[English](../../README.md) · [Deutsch](README.de.md) · [العربية](README.ar.md) · [Français](README.fr.md) · [Español](README.es.md) · [Português](README.pt.md) · [中文](README.zh.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [हिन्दी](README.hi.md) · [Türkçe](README.tr.md)

ZellijIdentity analyse des données normalisées d’identités AWS, Azure et GCP. Le laboratoire local ne nécessite aucun identifiant cloud.

- [Web](https://abdelbarakh.github.io/ZellijIdentity/) · [GitHub Releases](https://github.com/Abdelbarakh/ZellijIdentity/releases) · [CI/CD](https://github.com/Abdelbarakh/ZellijIdentity/actions/workflows/distribution.yml)
- [Architecture / Flow diagrams](../ARCHITECTURE.md) · [Case study](../CASE_STUDY.md) · [Security](../../SECURITY.md)

## Fonctionnalités

Inventaire des identités et import/export JSON ; simulation des politiques avec priorité au refus explicite ; détection de MFA manquante, identités inactives et permissions génériques ; accès temporaire, approbation, révocation et audit de session.

## Installation

Windows : EXE ; macOS Intel/Apple Silicon : DMG ; Linux : AppImage ; Android : APK de développement ; Web et iOS : PWA ; CLI : Node.js 22+. Les fichiers sont publiés après réussite de la CI.

[Platform build & setup](../PLATFORMS.md)

## Démarrage rapide

```bash
npm test
node cli.mjs scan --inventory docs/example-inventory.json
node cli.mjs simulate omar storage:write project/private/payroll --inventory docs/example-inventory.json
npm start
```

http://localhost:8080

## État et limites

Les modifications sont enregistrées localement après application. Une politique de lecture AWS S3 limitée peut être appliquée via la CLI authentifiée. Azure et GCP restent en lecture seule ; pas de normalisation automatique ni d’authentification de production. Les paquets desktop ne sont pas signés ; Android utilise une signature de débogage. [AWS apply](../../README.md#authenticated-aws-apply).

## Licence

[Apache License 2.0](../../LICENSE) · [NOTICE](../../NOTICE)
