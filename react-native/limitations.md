> For AI agents: the complete documentation index is available at https://nodejs-mobile-reborn.github.io/llms.txt, the full documentation bundle is available at https://nodejs-mobile-reborn.github.io/llms-full.txt.

# Limitations

- Node.js cannot be restarted without restarting the app process.
- `child_process` cannot start Node.js again or run programs that packages bring along. iOS does not allow apps to start other programs, and Android does not allow it for files in the storage of the app. Use worker threads instead.
- iOS does not allow apps to create machine code, so JavaScript is only interpreted there. CPU-intensive code is [slower than on Android](https://nodejs-mobile-reborn.github.io/react-native/api-nodejs.md#slow-code), and [WebAssembly](https://nodejs-mobile-reborn.github.io/docs/guides/webassembly-on-ios.md) runs through a much slower JavaScript implementation.
- Node.js does not run `.ts` files. [Compile them to JavaScript](https://nodejs-mobile-reborn.github.io/docs/guides/typescript.md) before you build the app.
- `dns.resolve()` and similar functions read the DNS servers of the phone [only once](https://nodejs-mobile-reborn.github.io/docs/guides/dns.md). `fetch`, `http` and `dns.lookup()` are not affected.
- `Intl` knows [16 languages](https://nodejs-mobile-reborn.github.io/docs/guides/languages.md) with all their regions, and uses English for others.
- The Node.js project cannot use React Native packages, and the React Native side cannot use built-in Node.js modules.
- iOS simulators on Intel Macs and Android emulators with the `x86` architecture are not supported.
- Android release builds block unencrypted HTTP by default. This also affects `fetch('http://localhost:…')` from React Native to a server in your Node.js project. The channel is not affected.

[What works differently](https://nodejs-mobile-reborn.github.io/docs/differences.md) compares Node.js on both systems with Node.js on a computer.

## App size

Node.js takes up 55 to 62 MB on the device. The download of the app grows by 20 to 23 MB. On Android, publish an App Bundle, so that every user only gets the architecture of their device.
