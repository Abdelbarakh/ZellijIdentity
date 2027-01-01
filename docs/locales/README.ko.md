<div align="center">
<img src="../logo.svg" width="104" alt="ZellijIdentity"/>
<h1>ZellijIdentity</h1>
<p>클라우드 ID 및 접근 관리 보안 작업대</p>
</div>

[English](../../README.md) · [Deutsch](README.de.md) · [العربية](README.ar.md) · [Français](README.fr.md) · [Español](README.es.md) · [Português](README.pt.md) · [中文](README.zh.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [हिन्दी](README.hi.md) · [Türkçe](README.tr.md)

ZellijIdentity는 AWS, Azure, GCP의 정규화된 ID 데이터를 분석합니다. 로컬 실험 환경에는 클라우드 인증 정보가 필요하지 않습니다.

- [Web](https://abdelbarakh.github.io/ZellijIdentity/) · [GitHub Releases](https://github.com/Abdelbarakh/ZellijIdentity/releases) · [CI/CD](https://github.com/Abdelbarakh/ZellijIdentity/actions/workflows/distribution.yml)
- [Architecture / Flow diagrams](../ARCHITECTURE.md) · [Case study](../CASE_STUDY.md) · [Security](../../SECURITY.md)

## 기능

ID 목록 및 JSON 가져오기/내보내기, 명시적 거부 우선 정책 시뮬레이션, MFA 누락·비활성 ID·와일드카드 권한 탐지, 임시 접근 요청·승인·취소 및 세션 감사.

## 설치

Windows: EXE, macOS (Intel/Apple Silicon): DMG, Linux: AppImage, Android: 개발 APK, Web 및 iOS: PWA, CLI: Node.js 22+. CI 빌드 성공 후 설치 파일이 게시됩니다.

[Platform build & setup](../PLATFORMS.md)

## 빠른 시작

```bash
npm test
node cli.mjs scan --inventory docs/example-inventory.json
node cli.mjs simulate omar storage:write project/private/payroll --inventory docs/example-inventory.json
npm start
```

http://localhost:8080

## 개발 상태와 제한

적용 후 작업 공간 변경 사항이 기기에 저장됩니다. 인증된 CLI로 제한된 AWS S3 읽기 정책을 적용할 수 있습니다. Azure와 GCP는 읽기 전용이며 자동 정규화 및 프로덕션 인증은 지원하지 않습니다. 데스크톱은 서명되지 않았으며 Android는 디버그 서명을 사용합니다. [AWS apply](../../README.md#authenticated-aws-apply).

## 라이선스

[Apache License 2.0](../../LICENSE) · [NOTICE](../../NOTICE)
