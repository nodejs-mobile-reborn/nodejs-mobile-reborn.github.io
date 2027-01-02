> For AI agents: the complete documentation index is available at https://nodejs-mobile-reborn.github.io/llms.txt, the full documentation bundle is available at https://nodejs-mobile-reborn.github.io/llms-full.txt.

# Versions and updates

The current version is **1.1.0**, with Node.js 26.15.1. The [changelog](https://nodejs-mobile-reborn.github.io/docs/changelog.md) lists what changed in each version.

## How versions are counted

From 1.5.0 on, the [React Native package](https://nodejs-mobile-reborn.github.io/react-native/index.md) has the same version as the library inside it.

Every Node.js LTS update raises the minor version by one, for example from 1.5.0 to 1.6.0. So does a larger change to the library itself. A smaller one raises the last number. A new LTS line, such as Node.js 27 after 26, is also only a minor version, although it can remove things your script uses.

So name an exact version in your app, and change it when you are ready to test.

## Where updates come from

1. Every six hours, a workflow looks for a new LTS version of Node.js.
2. If there is one, it moves the changes of this project to the new source and compiles it for every platform.
3. It runs over 100 tests in an app, and more than 7,500 tests of Node.js itself, in an emulator and a simulator. A test that passed in the last release has to pass again.
4. Only if everything worked, it publishes a new version on GitHub and Maven Central.
5. The [React Native package](https://nodejs-mobile-reborn.github.io/react-native/index.md) looks for new versions every hour. It runs its own tests, and then publishes an update with the same version, also after a patch.

A version that is out never changes.

:::tip
The automatic tests run in an emulator and a simulator. Try a new version on a real phone before you ship it.
:::

## Update an app

| Your app uses | What to change |
| - | - |
| Gradle | The version in `build.gradle.kts` |
| Swift Package Manager | The exact version in Xcode, under **Package Dependencies** |
| CocoaPods | The tag in the `Podfile`, then run `pod update nodejs-mobile-reborn` |
| React Native | `npm install nodejs-mobile-react-native-reborn@latest`, then `pod install` and a new build |

Then:

- Read the release notes of [Node.js](https://nodejs.org/en/blog) if the major version changed.
- Compile [packages with native code](https://nodejs-mobile-reborn.github.io/docs/guides/packages-with-native-code.md) again if they do not use Node-API.
- Replace the file with [more languages](https://nodejs-mobile-reborn.github.io/docs/guides/languages.md), if you use one. It has to match exactly.
