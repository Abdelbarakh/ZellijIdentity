<div align="center">
<img src="../logo.svg" width="104" alt="ZellijIdentity"/>
<h1>ZellijIdentity</h1>
<p>Bulut kimlik ve erişim yönetimi güvenlik atölyesi</p>
</div>

[English](../../README.md) · [Deutsch](README.de.md) · [العربية](README.ar.md) · [Français](README.fr.md) · [Español](README.es.md) · [Português](README.pt.md) · [中文](README.zh.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [हिन्दी](README.hi.md) · [Türkçe](README.tr.md)

ZellijIdentity, AWS, Azure ve GCP için normalize edilmiş kimlik verilerini analiz eder. Yerel laboratuvar bulut kimlik bilgisi gerektirmez.

- [Web](https://abdelbarakh.github.io/ZellijIdentity/) · [GitHub Releases](https://github.com/Abdelbarakh/ZellijIdentity/releases) · [CI/CD](https://github.com/Abdelbarakh/ZellijIdentity/actions/workflows/distribution.yml)
- [Architecture / Flow diagrams](../ARCHITECTURE.md) · [Case study](../CASE_STUDY.md) · [Security](../../SECURITY.md)

## Özellikler

Kimlik envanteri ve JSON içe/dışa aktarma; açık reddin öncelikli olduğu politika simülasyonu; eksik MFA, etkin olmayan kimlikler ve joker karakterli izinlerin tespiti; geçici erişim, onay, iptal ve oturum denetimi.

## Kurulum

Windows: EXE; macOS (Intel/Apple Silicon): DMG; Linux: AppImage; Android: geliştirme APK; Web ve iOS: PWA; CLI: Node.js 22+. Kurulum dosyaları başarılı CI derlemesinden sonra yayımlanır.

[Platform build & setup](../PLATFORMS.md)

## Hızlı başlangıç

```bash
npm test
node cli.mjs scan --inventory docs/example-inventory.json
node cli.mjs simulate omar storage:write project/private/payroll --inventory docs/example-inventory.json
npm start
```

http://localhost:8080

## Geliştirme durumu ve sınırlar

Uygula seçildikten sonra değişiklikler cihazda saklanır. Kimliği doğrulanmış CLI ile sınırlı AWS S3 okuma politikası uygulanabilir. Azure ve GCP salt okunur; otomatik normalizasyon ve üretim kimlik doğrulaması yoktur. Masaüstü paketleri imzasız, Android hata ayıklama imzalıdır. [AWS apply](../../README.md#authenticated-aws-apply).

## Lisans

[Apache License 2.0](../../LICENSE) · [NOTICE](../../NOTICE)
