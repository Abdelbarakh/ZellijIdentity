<div align="center">
<img src="../logo.svg" width="104" alt="ZellijIdentity"/>
<h1>ZellijIdentity</h1>
<p>クラウド ID・アクセス管理セキュリティ作業台</p>
</div>

[English](../../README.md) · [Deutsch](README.de.md) · [العربية](README.ar.md) · [Français](README.fr.md) · [Español](README.es.md) · [Português](README.pt.md) · [中文](README.zh.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [हिन्दी](README.hi.md) · [Türkçe](README.tr.md)

ZellijIdentity は AWS、Azure、GCP の標準化された ID データを分析します。ローカル実験環境にクラウド認証情報は不要です。

- [Web](https://abdelbarakh.github.io/ZellijIdentity/) · [GitHub Releases](https://github.com/Abdelbarakh/ZellijIdentity/releases) · [CI/CD](https://github.com/Abdelbarakh/ZellijIdentity/actions/workflows/distribution.yml)
- [Architecture / Flow diagrams](../ARCHITECTURE.md) · [Case study](../CASE_STUDY.md) · [Security](../../SECURITY.md)

## 機能

ID インベントリと JSON 入出力、明示的拒否を優先するポリシーシミュレーション、MFA 未設定・無効 ID・ワイルドカード権限の検出、一時アクセス申請・承認・取り消し・セッション監査。

## インストール

Windows: EXE、macOS (Intel/Apple Silicon): DMG、Linux: AppImage、Android: 開発用 APK、Web・iOS: PWA、CLI: Node.js 22+。CI ビルド成功後に配布されます。

[Platform build & setup](../PLATFORMS.md)

## クイックスタート

```bash
npm test
node cli.mjs scan --inventory docs/example-inventory.json
node cli.mjs simulate omar storage:write project/private/payroll --inventory docs/example-inventory.json
npm start
```

http://localhost:8080

## 開発状況と制約

適用後、変更は端末内に保存されます。認証済み CLI で限定的な AWS S3 読み取りポリシーを適用できます。Azure と GCP は読み取り専用で、自動標準化と本番認証は未対応です。デスクトップは未署名、Android はデバッグ署名です。 [AWS apply](../../README.md#authenticated-aws-apply).

## ライセンス

[Apache License 2.0](../../LICENSE) · [NOTICE](../../NOTICE)
