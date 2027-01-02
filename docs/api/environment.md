> For AI agents: the complete documentation index is available at https://nodejs-mobile-reborn.github.io/llms.txt, the full documentation bundle is available at https://nodejs-mobile-reborn.github.io/llms-full.txt.

# Environment variables

Node.js reads some settings from environment variables. An app has no command line, so set them in code, **before** `start`:

**Android**

```kotlin
import android.system.Os

Os.setenv("NODE_OPTIONS", "--max-old-space-size=256", true)
NodeRuntime.start(context, "main.js")
```

**iOS**

```swift
setenv("NODE_OPTIONS", "--max-old-space-size=256", 1)
try NodeRuntime.start(script: "main.js")
```

**React Native**

```ts
nodejs.start('main.js', { env: { NODE_OPTIONS: '--max-old-space-size=256' } });
```

Your own variables work the same way. The script reads them from `process.env`.

## Useful variables

| Variable | What it does |
| - | - |
| `NODE_OPTIONS` | [Options of Node.js](https://nodejs.org/docs/latest-v26.x/api/cli.html#node_optionsoptions), separated by spaces |
| `NODE_EXTRA_CA_CERTS` | A file with [certificates of your own](https://nodejs-mobile-reborn.github.io/docs/guides/certificates-and-local-networks.md) |
| `NODE_ICU_DATA` | A folder with the data for [more languages](https://nodejs-mobile-reborn.github.io/docs/guides/languages.md) |
| `NODE_COMPILE_CACHE` | A folder where Node.js keeps compiled code for a faster start. See below |

## Useful options

| In `NODE_OPTIONS` | What it does |
| - | - |
| `--max-old-space-size=256` | Limits the memory for JavaScript objects, in megabytes |
| `--inspect` | Opens the [debugger](https://nodejs-mobile-reborn.github.io/docs/guides/debug-and-measure.md) |
| `--cpu-prof` | Writes a [profile](https://nodejs-mobile-reborn.github.io/docs/guides/debug-and-measure.md) when Node.js stops |
| `--enable-source-maps` | Errors name the line in the [TypeScript](https://nodejs-mobile-reborn.github.io/docs/guides/typescript.md) |

## Keep compiled code \{#compile-cache}

With `NODE_COMPILE_CACHE`, Node.js loads scripts and packages faster from the second start on. It writes the cache when it exits, which hardly ever happens in an app. So write it yourself, once the script has loaded its packages:

```js
const { flushCompileCache } = require('node:module');
setTimeout(flushCompileCache, 5000).unref();
```

Use a folder in the cache directory of the app. The [React Native package](https://nodejs-mobile-reborn.github.io/react-native/api-nodejs.md#compile-cache) does all of this by itself.

## What is already set

On Android, the library sets `HOME` to the files directory and `TMPDIR` to the cache directory of the app. On iOS, the system sets both.

An iPhone does not allow files directly in `HOME`, although a simulator does. If a package wants to keep files there, give it another folder before you load it:

```js
process.env.HOME = process.cwd();
```

On Android, `TZ` has no effect: local time always follows the time zone of the phone.
