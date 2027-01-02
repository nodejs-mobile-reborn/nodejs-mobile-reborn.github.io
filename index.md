> For AI agents: the complete documentation index is available at https://nodejs-mobile-reborn.github.io/llms.txt, the full documentation bundle is available at https://nodejs-mobile-reborn.github.io/llms-full.txt.

# Node.js inside your mobile app

> Your script runs on its own thread in an Android, iOS or React Native app, with npm packages, fetch, SQLite and worker threads.

[Get started](/docs/quick-start) | [React Native](/react-native/)

## Features

- [message **Messages both ways**](/docs/api/javascript): The app and the script send text on named channels. A message waits until the script is ready for it.
- [box **Packages from npm**](/docs/project): Plain JavaScript packages work as they are. Packages with native code can be compiled for the phone.
- [reload **Follows Node.js LTS**](/docs/versions): New LTS versions are picked up, built and released by themselves, as a new version of the library.
- [shield **Tested before release**](/docs/internals/how-it-works): Over 100 tests in an app, and more than 7,500 tests of Node.js itself, in an emulator and a simulator.
- [download **Nothing to compile**](/docs/quick-start): Ready for Gradle, Swift Package Manager and CocoaPods. In React Native, one npm package does both platforms.
- [smartphone **The app goes on**](/docs/guides/stop-nodejs): process.exit() and uncaught errors stop Node.js. Your app keeps running and gets the exit code.
