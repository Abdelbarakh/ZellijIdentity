# Platform editions · 0.2.0

| Edition | Format | Build method |
|---|---|---|
| Web | GitHub Pages / installable PWA / ZIP | Already hosted; ZIP in distribution workflow |
| CLI | npm tarball | `npm pack`; Node.js 22+ |
| Windows x64 | NSIS EXE | Electron Builder, Windows runner |
| macOS Intel / Apple Silicon | DMG | Electron Builder, macOS runner |
| Linux x64 | AppImage | Electron Builder, Linux runner |
| Android 8+ | Debug APK | Native Java WebView, JDK 17, Gradle 8.13, Android SDK 35 |
| iOS | PWA | Safari: Share → Add to Home Screen; no native IPA |

Download successful build artifacts from [Actions](https://github.com/Abdelbarakh/ZellijIdentity/actions/workflows/distribution.yml) or [Releases](https://github.com/Abdelbarakh/ZellijIdentity/releases). The release workflow publishes a prerelease only after every build succeeds, with SHA-256 checksums. No installer is claimed available before the workflow completes.

## Desktop from source
```bash
npm install --prefix desktop
npm --prefix desktop start
npm --prefix desktop run build
```
Electron bundles the workbench, uses an isolated renderer and disallows external navigation except explicit project links. Windows and macOS packages are unsigned; macOS notarization and Windows signing require developer credentials, not included. Do not disable system security protections to install an untrusted package.

## Android from source
Install Android SDK 35, JDK 17 and Gradle 8.13:
```bash
gradle -p android :app:assembleDebug
```
Android Studio can open the android directory. The output is a debug-signed APK for development/testing, not Play Store distribution. The app bundles the same workbench, uses a local HTTPS origin, blocks external navigation, and requests no Internet permission. Import/export uses Android's document picker. A release-signing keystore and store compliance review are not included.

## CLI
```bash
npm pack
npm install -g ./zellij-identity-0.2.0.tgz
zellij-identity scan
zellij-identity simulate omar storage:write project/private/payroll
```
No bundled Node runtime. Exit code 2 is a denied decision, not a crash.

## Web
[Open ZellijIdentity](https://abdelbarakh.github.io/ZellijIdentity/). To run a downloaded ZIP locally, extract it and serve its docs directory via `python -m http.server 8080 --directory docs`; do not open index.html via file://.

## Scope
All editions share the same educational IAM engine. Native wrappers are not a production identity provider, and cloud collectors remain separate CLI tools. Build and device-level validation should be checked in Actions; not all device/OS combinations have been tested.
