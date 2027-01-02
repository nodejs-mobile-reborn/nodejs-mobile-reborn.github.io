> For AI agents: the complete documentation index is available at https://nodejs-mobile-reborn.github.io/llms.txt, the full documentation bundle is available at https://nodejs-mobile-reborn.github.io/llms-full.txt.

# Changelog

What changed in the library for Android and iOS, and in the [React Native package](https://nodejs-mobile-reborn.github.io/react-native/index.md). From 1.5.0 on, both have the same version.

## 1.1.0 (2027-01-02)

- **A quarter smaller.** On arm64 phones Node.js takes up 61 instead of 80 MB on Android, and 55 instead of 75 MB on iOS. Compressed, as in the download of an app, it is 23 instead of 28 MB, and 20 instead of 26 MB. It starts about 5% faster on a Galaxy S24, and uses less memory.
- **`.ts` files no longer run as they are.** [Compile them](https://nodejs-mobile-reborn.github.io/docs/guides/typescript.md) before you build the app.
- `Intl.DisplayNames` has the names of countries, languages, scripts and currencies in all [16 languages](https://nodejs-mobile-reborn.github.io/docs/guides/languages.md). Before, it only gave back the codes.
- The library exports only Node-API, libuv, and the public functions of V8 and Node.js. [Packages with native code](https://nodejs-mobile-reborn.github.io/docs/guides/packages-with-native-code.md) that used the OpenSSL, SQLite or zlib inside it have to bring their own.
- For crash reports of iOS, each release has the file `ios-symbols-<version>.zip`. [Guides](https://nodejs-mobile-reborn.github.io/docs/guides/debug-and-measure.md) says what to do with it.

## 1.0.1 (2026-12-31)

- **Android apps get the library from Maven Central**, with one line in `build.gradle.kts`. Before, they needed a repository of their own in the settings of Gradle. You can still [take it from GitHub](https://nodejs-mobile-reborn.github.io/docs/guides/android-without-maven-central.md).
- The library itself is the same as in 1.0.0.

## 1.0.0 (2026-12-30)

The first release, with Node.js 26.

- Runs your script and its npm packages inside an app, on a thread of its own. Needs Android 7.0 or iOS 16.5, or newer.
- The script and the app send each other messages, with `on`, `off` and `send` in JavaScript, and `NodeRuntime` in Kotlin, Java and Swift.
- The app keeps running when Node.js ends, also after `process.exit()` or an uncaught error. `onExit` tells it the exit code.
- For iOS, the library comes with the Swift Package Manager or CocoaPods, and brings its own privacy manifest for the App Store.
- [Packages with native code](https://nodejs-mobile-reborn.github.io/docs/guides/packages-with-native-code.md) work after you have compiled them for the phone.
- `Intl` knows [16 languages](https://nodejs-mobile-reborn.github.io/docs/guides/languages.md) with all their regions.
- [WebAssembly on iOS](https://nodejs-mobile-reborn.github.io/docs/guides/webassembly-on-ios.md) runs through a replacement in JavaScript, with limits.
- New LTS versions of Node.js are built, tested and released automatically.

## React Native package before 1.5.0

It had versions of its own then.

### React Native package 0.4.0

- New function [`keepListening(server)`](https://nodejs-mobile-reborn.github.io/react-native/api-nodejs.md#keep-listening) for the Node.js project. When an iPhone is locked
  while the app is in the background, iOS takes the ports of the app away, and the server refuses every connection from
  then on. This opens it again when the app comes back
- The README explains how to find [slow code on iOS](https://nodejs-mobile-reborn.github.io/react-native/api-nodejs.md#slow-code) with a CPU profile

### React Native package 0.3.0

- `dns.resolve()`, `dns.resolveMx()` and the similar functions work on Android. They failed with `ECONNREFUSED`, because
  Node.js did not know the DNS servers of the phone. This adds the permission `ACCESS_NETWORK_STATE`, which does not ask
  the user anything
- **Node.js no longer runs `.ts` files**, which saves 3 MB. Compile them to JavaScript before you build the app, as the
  [guide](https://nodejs-mobile-reborn.github.io/docs/guides/typescript.md) shows
- Node.js takes up a quarter less space on the device: 61 instead of 80 MB on Android (`arm64-v8a`)
  and 55 instead of 75 MB on iOS. The download of the app gets 5 to 6 MB smaller
- `Intl.DisplayNames` has the names of countries, languages, scripts and currencies in all 16 languages
- Native addons can only use Node-API, libuv and the public functions of V8 and Node.js. Functions of other libraries
  inside Node.js, such as OpenSSL and zlib, are no longer visible to them
- Releases of the library have symbols for crash reports
  [of iOS](https://nodejs-mobile-reborn.github.io/docs/guides/debug-and-measure.md) too
- Faster starts: Node.js now keeps [compiled code](https://nodejs-mobile-reborn.github.io/react-native/api-nodejs.md#compile-cache) for the next start. Until now it only did so
  when it ended, which hardly ever happens on a phone. Loading Express and socket.io takes 70 instead of 84 ms on a
  Galaxy S24
- `react` and `react-native` are optional peer dependencies. A server project that installs this package for the types of
  the bridge gets no warnings about them, and npm does not install them there
- Node.js 26.15.1, from nodejs-mobile-reborn 1.1.0

### React Native package 0.2.0

- Node.js 26.15.1 instead of 24.24.0, from
  [nodejs-mobile-reborn](https://github.com/unofficialmohit/nodejs-mobile-reborn) instead of digidem/nodejs-mobile
- **iOS 16.5 or newer is required**, because Node.js 26 needs it. The README explains
  [how to set it](https://nodejs-mobile-reborn.github.io/react-native/installation.md#minimum-version-of-ios)
- `Intl` knows 16 languages instead of only English
- There is no `lite` flavor anymore. Apps that have it in their `package.json` get the full Node.js and a warning
- The library for Android is downloaded from Maven Central, or from GitHub if that does not work
- `NODEJS_MOBILE_MIRROR` also needs the archive with the headers of Node.js

### React Native package 0.1.2

- In the Node.js project, `app` and `channel` can also be imported from `nodejs-mobile-react-native-reborn/rn-bridge`
- Corrections in the README and in the description of the `args` option

### React Native package 0.1.1

- No changes to the library. First release that is published from GitHub.

### React Native package 0.1.0

First release.

- Node.js 24.24.0 for Android (`arm64-v8a`, `armeabi-v7a`, `x86_64`) and iOS (devices and arm64 simulators)
- TurboModule for the New Architecture, React Native 0.76 and newer
- API of `nodejs-mobile-react-native`, plus `args` and `env` options, `isRunning`, `addExitListener`, `once` and `BigInt`
  support
- The app keeps running when Node.js ends
- Native addons are compiled or taken from prebuilt files during the build of the app
- `full` and `lite` flavors of Node.js
- CocoaPods and, with React Native 0.89 or newer, Swift Package Manager
- Support for 16 KB memory pages on Android
