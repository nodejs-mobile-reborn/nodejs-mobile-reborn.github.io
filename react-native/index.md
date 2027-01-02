> For AI agents: the complete documentation index is available at https://nodejs-mobile-reborn.github.io/llms.txt, the full documentation bundle is available at https://nodejs-mobile-reborn.github.io/llms-full.txt.

# Node.js in React Native

`nodejs-mobile-react-native-reborn` runs Node.js inside your React Native app, on Android and iOS. Node.js runs on its own thread next to your app, and both exchange messages through a channel.

It contains [the library](https://nodejs-mobile-reborn.github.io/docs/index.md) of this website, and has the same version as that from 1.5.0 on. The current version, **0.4.0**, comes with Node.js 26.15.1. The [changelog](https://nodejs-mobile-reborn.github.io/docs/changelog.md) lists what changed in each version.

## What you get

- The built-in modules of Node.js and most npm packages
- Packages with native code, which are compiled for Android and iOS while your app is built
- A TurboModule for the New Architecture
- No changes to native code. Apart from the [minimum version of iOS](https://nodejs-mobile-reborn.github.io/react-native/installation.md#minimum-version-of-ios), you do not edit Gradle files, the Podfile, the Xcode project, Kotlin, Swift or Objective-C
- CocoaPods and Swift Package Manager
- Devices with 16 KB memory pages on Android
- TypeScript types on both sides

## Requirements

| | |
| - | - |
| React Native | 0.76 or newer, with the New Architecture |
| Android | 7.0 (API 24) or newer, on `arm64-v8a`, `armeabi-v7a` or `x86_64` |
| iOS | 16.5 or newer, on devices and on simulators of Macs with Apple silicon |
| Your computer | Node.js 20.19.4 or newer |

Expo Go cannot load this package, because it contains native code. Use a development build.

## In short

```sh
npm install nodejs-mobile-react-native-reborn
npx nodejs-mobile-react-native-reborn init
```

```js title="nodejs-assets/nodejs-project/main.js"
const { channel } = require('nodejs-mobile-react-native-reborn/rn-bridge');

channel.on('message', (message) => {
  channel.send(`Node.js ${process.version} received: ${message}`);
});
```

```tsx title="App.tsx"
import nodejs from 'nodejs-mobile-react-native-reborn';

nodejs.channel.addListener('message', (message) => console.log(message));
nodejs.start('main.js').catch(console.error);
nodejs.channel.send('Hello');
```

## Next

- [Installation](https://nodejs-mobile-reborn.github.io/react-native/installation.md)
- [Usage](https://nodejs-mobile-reborn.github.io/react-native/usage.md)
- [Upgrade](https://nodejs-mobile-reborn.github.io/react-native/upgrading.md) from `nodejs-mobile-react-native`
- The package on [npm](https://www.npmjs.com/package/nodejs-mobile-react-native-reborn) and [GitHub](https://github.com/unofficialmohit/nodejs-mobile-react-native-reborn)
