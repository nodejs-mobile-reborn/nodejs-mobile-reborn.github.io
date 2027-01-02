> For AI agents: the complete documentation index is available at https://nodejs-mobile-reborn.github.io/llms.txt, the full documentation bundle is available at https://nodejs-mobile-reborn.github.io/llms-full.txt.

# Your Node.js project

The Node.js side of your app is an ordinary Node.js project in a folder named `nodejs-project`.

```
nodejs-project/
  main.js            the script that you start
  package.json       only if you use packages
  node_modules/      made by npm install, and part of the app
  lib/…              your other files
```

On Android the folder belongs in `src/main/assets/`. On iOS it is a folder reference in the app target.

## Packages

Run `npm install` in the folder, as for any project:

```sh
cd nodejs-project
npm install express
```

`node_modules` becomes part of the app, so leave out what only you need: `npm install --omit=dev`. To ship one small file instead of a whole `node_modules`, bundle the project with `esbuild`. The [TypeScript guide](https://nodejs-mobile-reborn.github.io/docs/guides/typescript.md) shows how, and it works for JavaScript too.

Packages in plain JavaScript work as they are. Packages with native code have to be [compiled for the phone](https://nodejs-mobile-reborn.github.io/docs/guides/packages-with-native-code.md).

## CommonJS, ES modules and TypeScript

CommonJS and ES modules both work, by the usual rules of Node.js:

```js title="main.js"
const app = require('nodejs-mobile-reborn');
```

```js title="main.mjs, or main.js with "type": "module" in package.json"
import * as app from 'nodejs-mobile-reborn';
```

TypeScript has to be compiled on your computer. Follow [these steps](https://nodejs-mobile-reborn.github.io/docs/guides/typescript.md).

## Messages

Messages are strings. Use JSON for anything else:

```js
app.on('search', (message) => {
  const { text, limit } = JSON.parse(message);
  app.send('results', JSON.stringify(find(text, limit)));
});
```

Convert binary data to text, for example with Base64. For large files, write the file on one side and send only its path.

## Files

| You want to | Use | Why |
| - | - | - |
| Read a file of your project | `path.join(__dirname, 'data.json')` | The project is in another place on every phone |
| Keep data | `process.cwd()`, or a relative path | The library sets it to a writable folder of the app |
| Write something temporary | `os.tmpdir()` | The system may empty it |

```js
const fs = require('node:fs');
const path = require('node:path');

const defaults = JSON.parse(fs.readFileSync(path.join(__dirname, 'defaults.json'), 'utf8'));
fs.writeFileSync('settings.json', JSON.stringify(defaults)); // in the working directory
```

:::warning Do not store data in the project folder
It is read-only on iOS, and replaced by every app update on Android.
:::

## Change the script

The script is part of the app, so build and run the app again after a change. The parts that do not need a phone can run on your computer with `node`, but `require('nodejs-mobile-reborn')` only works in the app.
