> For AI agents: the complete documentation index is available at https://nodejs-mobile-reborn.github.io/llms.txt, the full documentation bundle is available at https://nodejs-mobile-reborn.github.io/llms-full.txt.

# Debug and measure

Set `NODE_OPTIONS` before `start`: `Os.setenv("NODE_OPTIONS", "--inspect", true)` on Android, `setenv("NODE_OPTIONS", "--inspect", 1)` on iOS. Then open `chrome://inspect` in Chrome on the computer.

- Android: run `adb forward tcp:9229 tcp:9229` first.
- iOS simulator: nothing more to do.
- iPhone: use `--inspect=0.0.0.0:9229`, and add the phone's address under **Configure** in Chrome. Anyone in the same network can then control your script, so never ship this.

**Find slow code.** iOS does not allow apps to create machine code, so calculations in JavaScript take much longer there. One hash of `bcryptjs` with cost 10 takes 1.2 seconds on an iPhone 15. Do not calculate like that while the script loads, because until then Node.js receives no messages and answers no requests. What Node.js has built in is not written in JavaScript and much faster, such as `crypto.scrypt()` for passwords.

A CPU profile shows what takes long. Put this at the top of the script:

```js
const fs = require('node:fs');
const { Session } = require('node:inspector');

const session = new Session();
session.connect();
session.post('Profiler.enable');
session.post('Profiler.start');

setTimeout(() => {
  session.post('Profiler.stop', (error, { profile }) => {
    fs.writeFileSync('start.cpuprofile', JSON.stringify(profile));
  });
}, 10_000);
```

Ten seconds after the start, the file is in the working directory. Copy it to the computer, and open it in Visual Studio Code or in the **Performance** panel of Chrome:

```sh
# iOS, with the name of your iPhone
xcrun devicectl device copy from --device 'My iPhone' --domain-type appDataContainer \
  --domain-identifier com.example.app --destination start.cpuprofile \
  --source 'Library/Application Support/start.cpuprofile'

# Android, with a debug build
adb exec-out run-as com.example.app cat files/start.cpuprofile > start.cpuprofile
```

In an ES module, `import` runs before all other lines. To see your imports in the profile, load them with `await import()` below these lines instead.

If Node.js stops by itself, the option `--cpu-prof` is enough. It writes the profile to the working directory at the end.

**Crash reports.** To see function names when an app crashes inside Node.js, take the symbols from the release on GitHub:

- Android: upload `android-symbols-<version>.zip` to Play Console. If your app has symbols of its own, put both in one zip file.
- iOS: unpack `ios-symbols-<version>.zip`, which exists since version 1.1.0. Put the `.dSYM` folder in `dSYMs` of the archive of your app, before you upload it. In Xcode's Organizer, **Show in Finder** and then **Show Package Contents** open the archive.
