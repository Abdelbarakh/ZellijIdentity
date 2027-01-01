<div align="center">
<img src="../logo.svg" width="104" alt="ZellijIdentity"/>
<h1>ZellijIdentity</h1>
<p>云身份与访问管理安全工作台</p>
</div>

[English](../../README.md) · [Deutsch](README.de.md) · [العربية](README.ar.md) · [Français](README.fr.md) · [Español](README.es.md) · [Português](README.pt.md) · [中文](README.zh.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [हिन्दी](README.hi.md) · [Türkçe](README.tr.md)

ZellijIdentity 分析 AWS、Azure 和 GCP 的标准化身份数据。本地实验环境无需云凭据。

- [Web](https://abdelbarakh.github.io/ZellijIdentity/) · [GitHub Releases](https://github.com/Abdelbarakh/ZellijIdentity/releases) · [CI/CD](https://github.com/Abdelbarakh/ZellijIdentity/actions/workflows/distribution.yml)
- [Architecture / Flow diagrams](../ARCHITECTURE.md) · [Case study](../CASE_STUDY.md) · [Security](../../SECURITY.md)

## 功能

身份清单与 JSON 导入导出；策略模拟，显式拒绝优先；检测缺失 MFA、未启用身份和通配权限；临时访问申请、审批、撤销及会话审计。

## 安装

Windows：EXE；macOS（Intel/Apple Silicon）：DMG；Linux：AppImage；Android：开发 APK；Web 与 iOS：PWA；CLI：Node.js 22+。安装包仅在 CI 构建成功后发布。

[Platform build & setup](../PLATFORMS.md)

## 快速开始

```bash
npm test
node cli.mjs scan --inventory docs/example-inventory.json
node cli.mjs simulate omar storage:write project/private/payroll --inventory docs/example-inventory.json
npm start
```

http://localhost:8080

## 开发状态与限制

应用后，工作区更改保存在本机。通过已认证的 CLI 可应用受限的 AWS S3 读取策略。Azure 和 GCP 仍为只读；不支持自动标准化或生产身份验证。桌面安装包未签名，Android 使用调试签名。 [AWS apply](../../README.md#authenticated-aws-apply).

## 许可证

[Apache License 2.0](../../LICENSE) · [NOTICE](../../NOTICE)
