> For AI agents: the complete documentation index is available at https://nodejs-mobile-reborn.github.io/llms.txt, the full documentation bundle is available at https://nodejs-mobile-reborn.github.io/llms-full.txt.

# Installation

## 1. Install the package


```sh [npm]
npm install nodejs-mobile-react-native-reborn
```

```sh [yarn]
yarn add nodejs-mobile-react-native-reborn
```

```sh [pnpm]
pnpm add nodejs-mobile-react-native-reborn
```

```sh [bun]
bun add nodejs-mobile-react-native-reborn
```

```sh [deno]
deno add npm:nodejs-mobile-react-native-reborn
```

```sh [vlt]
vlt install nodejs-mobile-react-native-reborn
```


## 2. Create the Node.js project

```sh
npx nodejs-mobile-react-native-reborn init
```

This creates `nodejs-assets/nodejs-project` with a small example. It never changes an existing project.

## 3. Set the minimum version of iOS \{#minimum-version-of-ios}

Node.js 26 needs iOS 16.5, and a new React Native app starts with an older version.

**React Native**

Change it in two places:

- In `ios/Podfile`, if you use CocoaPods: `platform :ios, '16.5'`
- In Xcode, under **Build Settings > iOS Deployment Target** of the project and the app target: `16.5`

**Expo**

Set it with [`expo-build-properties`](https://docs.expo.dev/versions/latest/sdk/build-properties/):

```json title="app.json"
{
  "expo": {
    "plugins": [
      ["expo-build-properties", { "ios": { "deploymentTarget": "16.5" } }]
    ]
  }
}
```

## 4. Install the iOS part

Use the package manager of your app:

**CocoaPods**

```sh
cd ios && pod install
```

**Swift Package Manager**

This needs React Native 0.89 or newer:

```sh
cd ios && npx react-native spm
```

## 5. Build the app

Build and run the app as usual. Android needs no extra step.

The Node.js library (about 70 MB for Android, 46 MB for iOS) is downloaded once, by the first Android build and by the iOS command above. Its checksum is verified, and it is kept in a cache for your other projects. For Android it comes from Maven Central, or from GitHub if that does not work. For iOS it comes from GitHub. The headers of Node.js (10 MB) come from nodejs.org.

## Switch from CocoaPods to Swift Package Manager

An app uses one of the two at a time. React Native can switch it in both directions, and this package needs no extra steps:

```sh
cd ios
npx react-native spm add --deintegrate   # from CocoaPods to Swift Package Manager
npx react-native spm deinit              # and back, followed by `pod install`
```

After switching to Swift Package Manager, open the `.xcodeproj` instead of the `.xcworkspace`.
