<div align="center">
<img src="../logo.svg" width="104" alt="ZellijIdentity"/>
<h1>ZellijIdentity</h1>
<p>Entorno de seguridad de identidad y acceso en la nube</p>
</div>

[English](../../README.md) · [Deutsch](README.de.md) · [العربية](README.ar.md) · [Français](README.fr.md) · [Español](README.es.md) · [Português](README.pt.md) · [中文](README.zh.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [हिन्दी](README.hi.md) · [Türkçe](README.tr.md)

ZellijIdentity analiza datos normalizados de identidades AWS, Azure y GCP. El laboratorio local no requiere credenciales de nube.

- [Web](https://abdelbarakh.github.io/ZellijIdentity/) · [GitHub Releases](https://github.com/Abdelbarakh/ZellijIdentity/releases) · [CI/CD](https://github.com/Abdelbarakh/ZellijIdentity/actions/workflows/distribution.yml)
- [Architecture / Flow diagrams](../ARCHITECTURE.md) · [Case study](../CASE_STUDY.md) · [Security](../../SECURITY.md)

## Funciones

Inventario e importación/exportación JSON; simulación de políticas con prioridad de denegación explícita; detección de MFA ausente, identidades inactivas y permisos comodín; acceso temporal, aprobación, revocación y auditoría de sesión.

## Instalación

Windows: EXE; macOS Intel/Apple Silicon: DMG; Linux: AppImage; Android: APK de desarrollo; Web e iOS: PWA; CLI: Node.js 22+. Los archivos se publican tras una compilación CI satisfactoria.

[Platform build & setup](../PLATFORMS.md)

## Inicio rápido

```bash
npm test
node cli.mjs scan
node cli.mjs simulate omar storage:write project/private/payroll
npm start
```

http://localhost:8080

## Estado y límites

Los conectores recopilan datos brutos en modo de solo lectura. No existe normalización automática, concesión real ni autenticación de producción. Los paquetes de escritorio no están firmados; Android usa firma de depuración.

## Licencia

[Apache License 2.0](../../LICENSE) · [NOTICE](../../NOTICE)
