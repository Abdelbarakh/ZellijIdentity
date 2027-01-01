<div dir="rtl">

<div align="center">
<img src="../logo.svg" width="104" alt="ZellijIdentity"/>
<h1>ZellijIdentity</h1>
<p>بيئة عمل لأمن الهوية وإدارة الوصول السحابي</p>
</div>

[English](../../README.md) · [Deutsch](README.de.md) · [العربية](README.ar.md) · [Français](README.fr.md) · [Español](README.es.md) · [Português](README.pt.md) · [中文](README.zh.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [हिन्दी](README.hi.md) · [Türkçe](README.tr.md)

يحلل ZellijIdentity بيانات الهوية المهيكلة لـ AWS وAzure وGCP. لا تحتاج البيئة التجريبية المحلية إلى بيانات اعتماد سحابية.

- [Web](https://abdelbarakh.github.io/ZellijIdentity/) · [GitHub Releases](https://github.com/Abdelbarakh/ZellijIdentity/releases) · [CI/CD](https://github.com/Abdelbarakh/ZellijIdentity/actions/workflows/distribution.yml)
- [Architecture / Flow diagrams](../ARCHITECTURE.md) · [Case study](../CASE_STUDY.md) · [Security](../../SECURITY.md)

## الوظائف

جرد الهويات واستيراد وتصدير JSON؛ محاكاة السياسات مع أولوية الرفض الصريح؛ رصد غياب MFA والهويات غير النشطة وصلاحيات Wildcard؛ طلبات وصول مؤقتة وموافقة وإلغاء وسجل تدقيق للجلسة.

## التثبيت

Windows: EXE؛ macOS (Intel وApple Silicon): DMG؛ Linux: AppImage؛ Android: APK للتطوير؛ Web وiOS: PWA؛ CLI: Node.js 22+. تُنشر حزم التثبيت بعد نجاح CI فقط.

[Platform build & setup](../PLATFORMS.md)

## البدء السريع

```bash
npm test
node cli.mjs scan --inventory docs/example-inventory.json
node cli.mjs simulate omar storage:write project/private/payroll --inventory docs/example-inventory.json
npm start
```

http://localhost:8080

## حالة التطوير والقيود

تُحفظ تغييرات مساحة العمل محلياً بعد الضغط على تطبيق. يمكن إنشاء سياسة قراءة محدودة لـ AWS S3 وتطبيقها عبر CLI مصادق عليه. جمع بيانات Azure وGCP للقراءة فقط؛ لا توجد مصادقة إنتاجية أو تسوية تلقائية. حزم سطح المكتب غير موقعة، وAndroid موقّع بمفتاح التصحيح. [AWS apply](../../README.md#authenticated-aws-apply).

## الترخيص

[Apache License 2.0](../../LICENSE) · [NOTICE](../../NOTICE)

</div>
