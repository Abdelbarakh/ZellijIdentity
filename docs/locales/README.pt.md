<div align="center">
<img src="../logo.svg" width="104" alt="ZellijIdentity"/>
<h1>ZellijIdentity</h1>
<p>Ambiente de segurança de identidades e acessos na nuvem</p>
</div>

[English](../../README.md) · [Deutsch](README.de.md) · [العربية](README.ar.md) · [Français](README.fr.md) · [Español](README.es.md) · [Português](README.pt.md) · [中文](README.zh.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [हिन्दी](README.hi.md) · [Türkçe](README.tr.md)

ZellijIdentity analisa dados normalizados de identidades AWS, Azure e GCP. O laboratório local não exige credenciais de nuvem.

- [Web](https://abdelbarakh.github.io/ZellijIdentity/) · [GitHub Releases](https://github.com/Abdelbarakh/ZellijIdentity/releases) · [CI/CD](https://github.com/Abdelbarakh/ZellijIdentity/actions/workflows/distribution.yml)
- [Architecture / Flow diagrams](../ARCHITECTURE.md) · [Case study](../CASE_STUDY.md) · [Security](../../SECURITY.md)

## Funcionalidades

Inventário e importação/exportação JSON; simulação de políticas com prioridade à negação explícita; deteção de MFA ausente, identidades inativas e permissões genéricas; acesso temporário, aprovação, revogação e auditoria da sessão.

## Instalação

Windows: EXE; macOS Intel/Apple Silicon: DMG; Linux: AppImage; Android: APK de desenvolvimento; Web e iOS: PWA; CLI: Node.js 22+. Os ficheiros só são publicados depois de uma compilação CI bem-sucedida.

[Platform build & setup](../PLATFORMS.md)

## Início rápido

```bash
npm test
node cli.mjs scan --inventory docs/example-inventory.json
node cli.mjs simulate omar storage:write project/private/payroll --inventory docs/example-inventory.json
npm start
```

http://localhost:8080

## Estado e limitações

As alterações são guardadas localmente após aplicar. Uma política de leitura limitada do AWS S3 pode ser aplicada pela CLI autenticada. Azure e GCP permanecem apenas para leitura; não há normalização automática nem autenticação de produção. Os pacotes desktop não são assinados; Android usa assinatura de depuração. [AWS apply](../../README.md#authenticated-aws-apply).

## Licença

[Apache License 2.0](../../LICENSE) · [NOTICE](../../NOTICE)
