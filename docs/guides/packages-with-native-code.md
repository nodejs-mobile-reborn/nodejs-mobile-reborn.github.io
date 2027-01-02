> For AI agents: the complete documentation index is available at https://nodejs-mobile-reborn.github.io/llms.txt, the full documentation bundle is available at https://nodejs-mobile-reborn.github.io/llms-full.txt.

# Packages with native code

A `.node` file made on a computer does not load on a phone. The package has to be compiled for each platform, and it has to use Node-API, which most native packages do. The headers are in the npm package `node-api-headers`.

The library exports Node-API, libuv, and the public functions of V8 and Node.js. What else is inside, such as OpenSSL, SQLite and zlib, cannot be used from outside since version 1.1.0. A package that needs one of them has to bring its own.

**Android.** Take `libnode.so` from the `jni` folder of the AAR, which is a zip file, and link to it. Without `-lnode` the package compiles but fails to load.

```sh
$NDK/toolchains/llvm/prebuilt/*/bin/aarch64-linux-android24-clang++ -shared -fPIC \
  -I node_modules/node-api-headers/include addon.cc \
  -L aar/jni/arm64-v8a -lnode -static-libstdc++ -Wl,-z,max-page-size=16384 -o addon.node
```

Put the result where the package looks for it. A 32-bit phone needs its own file, made with `armv7a-linux-androideabi24-clang++`.

**iOS.** Native code has to be a signed framework in the app, not a file in `nodejs-project`:

```sh
xcrun -sdk iphoneos clang++ -target arm64-apple-ios16.5 -dynamiclib -undefined dynamic_lookup \
  -install_name @rpath/Addon.framework/Addon \
  -I node_modules/node-api-headers/include addon.cc -o Addon.framework/Addon
```

Give the framework an `Info.plist`, add it to the app with **Embed & Sign**, and load it by path:

```js
const addon = { exports: {} };
process.dlopen(addon, path.join(__dirname, '../Frameworks/Addon.framework/Addon'));
```

If there is a version of the package in plain JavaScript or WebAssembly, that is less work. SQLite is part of Node.js: `require('node:sqlite')`.
