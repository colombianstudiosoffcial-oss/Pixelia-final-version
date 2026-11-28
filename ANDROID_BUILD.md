# Pixelia Android APK

This keeps the existing Pixelia website as the app's web content. The original
`index.html` and its Supabase configuration stay in place; Capacitor packages
that page in an Android WebView and does not replace Supabase.
The app needs an internet connection for Supabase and the existing CDN-hosted
JavaScript libraries.

## Build an installable debug APK

Requirements: Node.js 22 or newer, JDK 21, and Android SDK platform/build tools
36.

```sh
npm install
npm run android:build
```

The installable debug APK is created at:

```text
android/app/build/outputs/apk/debug/app-debug.apk
```

The `Build Pixelia Android APK` GitHub Actions workflow can also produce the APK
as a downloadable workflow artifact. It is manually triggered; these local
workspace changes are not sent to GitHub unless you explicitly push them.

The debug APK is suitable for installation and testing. Publishing through
Google Play requires a separately signed release build and a signing key.
