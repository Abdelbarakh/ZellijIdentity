<div align="center">
<img src="../logo.svg" width="104" alt="ZellijIdentity"/>
<h1>ZellijIdentity</h1>
<p>क्लाउड पहचान और पहुँच प्रबंधन सुरक्षा कार्यशाला</p>
</div>

[English](../../README.md) · [Deutsch](README.de.md) · [العربية](README.ar.md) · [Français](README.fr.md) · [Español](README.es.md) · [Português](README.pt.md) · [中文](README.zh.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [हिन्दी](README.hi.md) · [Türkçe](README.tr.md)

ZellijIdentity AWS, Azure और GCP के मानकीकृत पहचान डेटा का विश्लेषण करता है। स्थानीय प्रयोगशाला को क्लाउड क्रेडेंशियल की आवश्यकता नहीं है।

- [Web](https://abdelbarakh.github.io/ZellijIdentity/) · [GitHub Releases](https://github.com/Abdelbarakh/ZellijIdentity/releases) · [CI/CD](https://github.com/Abdelbarakh/ZellijIdentity/actions/workflows/distribution.yml)
- [Architecture / Flow diagrams](../ARCHITECTURE.md) · [Case study](../CASE_STUDY.md) · [Security](../../SECURITY.md)

## सुविधाएँ

पहचान सूची और JSON आयात/निर्यात; स्पष्ट अस्वीकृति को प्राथमिकता देने वाला नीति सिम्युलेटर; अनुपस्थित MFA, निष्क्रिय पहचान और वाइल्डकार्ड अनुमतियों की जाँच; अस्थायी पहुँच, स्वीकृति, निरस्तीकरण और सत्र ऑडिट।

## स्थापना

Windows: EXE; macOS (Intel/Apple Silicon): DMG; Linux: AppImage; Android: विकास APK; Web और iOS: PWA; CLI: Node.js 22+। सफल CI बिल्ड के बाद ही स्थापना फ़ाइलें प्रकाशित होती हैं।

[Platform build & setup](../PLATFORMS.md)

## त्वरित शुरुआत

```bash
npm test
node cli.mjs scan
node cli.mjs simulate omar storage:write project/private/payroll
npm start
```

http://localhost:8080

## विकास स्थिति और सीमाएँ

क्लाउड कनेक्टर केवल पढ़ने के लिए कच्चा डेटा इकट्ठा करते हैं। स्वचालित मानकीकरण, वास्तविक अनुमतियाँ या उत्पादन प्रमाणीकरण उपलब्ध नहीं हैं। डेस्कटॉप पैकेज असाइनित हैं; Android डिबग हस्ताक्षरित है।

## लाइसेंस

[Apache License 2.0](../../LICENSE) · [NOTICE](../../NOTICE)
