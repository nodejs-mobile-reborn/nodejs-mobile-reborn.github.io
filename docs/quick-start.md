> For AI agents: the complete documentation index is available at https://nodejs-mobile-reborn.github.io/llms.txt, the full documentation bundle is available at https://nodejs-mobile-reborn.github.io/llms-full.txt.

# Quick start

At the end of this page, your app sends a name to Node.js and shows the greeting that comes back.

:::tip React Native
For a React Native app, follow the [React Native installation](https://nodejs-mobile-reborn.github.io/react-native/installation.md) instead. It has fewer steps.
:::

## 1. Write the script

Create a folder named `nodejs-project` with this file in it:

```js title="nodejs-project/main.js"
const app = require('nodejs-mobile-reborn');

app.on('name', (name) => {
  app.send('greeting', `Hello ${name}, this is Node.js ${process.version}`);
});
```

`nodejs-mobile-reborn` is built into the library, so there is nothing to install for it. If you use npm packages, run `npm install` in this folder.

## 2. Add the library

**Android**

```kotlin title="app/build.gradle.kts"
android {
    androidResources {
        // By default Android leaves out files that start with "." and folders
        // that start with "_", and some npm packages have those.
        ignoreAssetsPattern = "!.git"
    }
}

dependencies {
    implementation("io.github.unofficialmohit:nodejs-mobile-reborn:1.1.0")
}
```

**iOS: Swift Package Manager**

In Xcode, choose **File > Add Package Dependencies** and enter this address:

```
https://github.com/unofficialmohit/nodejs-mobile-reborn
```

Set the rule to **Exact Version** and enter `1.1.0`.

**iOS: CocoaPods**

```ruby title="Podfile"
platform :ios, '16.5'

target 'YourApp' do
  use_frameworks! # optional
  pod 'nodejs-mobile-reborn',
      :git => 'https://github.com/unofficialmohit/nodejs-mobile-reborn.git', :tag => '1.1.0'
end
```

Run `pod install` and open the `.xcworkspace`.

## 3. Add the script to the app

**Android**

Put the folder in the assets of the app:

```
app/src/main/assets/nodejs-project/main.js
```

**iOS: Swift Package Manager**

Drag the folder into the app target in Xcode and add it as a **folder reference**. The folder is then blue, and keeps its structure in the app.

**iOS: CocoaPods**

Drag the folder into the app target in Xcode and add it as a **folder reference**. The folder is then blue, and keeps its structure in the app.

## 4. Start it

Add listeners first, then start Node.js. A message that nobody in the app listens for is dropped.

**Android**

```kotlin title="MainActivity.kt"
import nodejs.mobile.reborn.NodeRuntime

NodeRuntime.on("greeting") { message -> textView.text = message }
NodeRuntime.start(context, "main.js")
NodeRuntime.send("name", "Android")
```

**iOS: Swift Package Manager**

```swift
import NodejsMobileReborn

NodeRuntime.on("greeting") { message in label.text = message }
try NodeRuntime.start(script: "main.js")
NodeRuntime.send("name", "iOS")
```

**iOS: CocoaPods**

```swift
import NodejsMobileReborn

NodeRuntime.on("greeting") { message in label.text = message }
try NodeRuntime.start(script: "main.js")
NodeRuntime.send("name", "iOS")
```

Run the app. It shows `Hello Android, this is Node.js v26.15.1`, or `Hello iOS, …`.

## Where the output goes

`console.log` goes to Logcat under the tag `node` on Android, and to the Xcode console on iOS. If nothing happens, look there first, then in [Troubleshooting](https://nodejs-mobile-reborn.github.io/docs/troubleshooting.md).

## Next

- [Your Node.js project](https://nodejs-mobile-reborn.github.io/docs/project.md): packages, files and folders
- [Android](https://nodejs-mobile-reborn.github.io/docs/android.md) and [iOS](https://nodejs-mobile-reborn.github.io/docs/ios.md) in detail
- [Examples](https://nodejs-mobile-reborn.github.io/docs/examples.md)
