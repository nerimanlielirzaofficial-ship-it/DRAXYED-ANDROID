# DRAXYED Android — WebView wrapper source project

This Android Studio project packages the **DRAXYED ULTIMATE 2.1.0** `injector.js` inside an Android WebView shell that opens Discord Web. It is an Android wrapper, not a system-wide microphone driver and it does not modify the official Discord Android app.

## Build an APK

1. Open this folder in Android Studio.
2. Install Android SDK Platform 35 and Android Build Tools using SDK Manager.
3. Use JDK 17 or newer and allow Gradle to sync (the Android Gradle Plugin and AndroidX WebKit dependency must be downloaded).
4. Choose **Build → Build Bundle(s) / APK(s) → Build APK(s)**.
5. The debug APK is normally at `app/build/outputs/apk/debug/app-debug.apk`.

## Important limitations

- This project source has not been compiled here: the current build environment does not have Gradle or an Android SDK installed.
- Discord Web may restrict voice/WebRTC in Android WebView. Granting microphone permission does not guarantee that Discord voice channels or the processed microphone stream will work.
- The extension's injection occurs after Discord pages finish loading. This is adequate only if Discord has not already acquired its microphone stream before injection; live behavior must be tested on-device.
- Soundpad-to-Discord routing depends on the DRAXYED audio engine successfully capturing and processing the active WebRTC microphone stream. Local playback is not proof of remote transmission.
- Android background execution, battery optimization, WebView version, and browser/device audio policies can affect operation.
- This wrapper only allows Discord domains inside the WebView. External links are blocked.

## Included engine

`app/src/main/assets/injector.js` is copied from the uploaded `DRAXYED-ULTIMATE-2.1.0.zip`. The source extension archive itself is not modified.
