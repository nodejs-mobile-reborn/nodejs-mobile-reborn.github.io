> For AI agents: the complete documentation index is available at https://nodejs-mobile-reborn.github.io/llms.txt, the full documentation bundle is available at https://nodejs-mobile-reborn.github.io/llms-full.txt.

# Using the library guides

The [docs of the library](https://nodejs-mobile-reborn.github.io/docs/index.md) also explain how Node.js behaves inside your React Native app, because it is the same Node.js. Only the functions around it have other names.

## The names

| In the library docs | In React Native |
| - | - |
| `require('nodejs-mobile-reborn')` | `require('nodejs-mobile-react-native-reborn/rn-bridge')` |
| `app.on(channel, listener)` | `channel.on(event, listener)` |
| `app.send(channel, message)` | `channel.post(event, ...args)` |
| `NodeRuntime.start(context, 'main.js')` | `nodejs.start('main.js')` |
| `NodeRuntime.on`, `NodeRuntime.send` | `nodejs.channel.addListener`, `nodejs.channel.post` |
| `NodeRuntime.onExit` | `nodejs.addExitListener` |
| `NodeRuntime.stop()` | Send an event, and call `process.exit()` in the script |
| `Os.setenv(…)`, `setenv(…)` before the start | The `env` option of `nodejs.start` |
| The Logcat tag `node` | The Logcat tag `NODEJS-MOBILE` |

:::warning The module nodejs-mobile-reborn does not exist in React Native
Use the bridge of the React Native package instead. It sends any JSON value, not only strings.
:::

## Guides that apply

| Guide | In React Native |
| - | - |
| [What works differently](https://nodejs-mobile-reborn.github.io/docs/differences.md) | The same |
| [TypeScript](https://nodejs-mobile-reborn.github.io/docs/guides/typescript.md) | The same steps. Mark the bridge as external: `--external:nodejs-mobile-react-native-reborn` |
| [DNS](https://nodejs-mobile-reborn.github.io/docs/guides/dns.md) | The same |
| [Languages](https://nodejs-mobile-reborn.github.io/docs/guides/languages.md) | The same. Send the language of the phone with `channel.post` |
| [WebAssembly on iOS](https://nodejs-mobile-reborn.github.io/docs/guides/webassembly-on-ios.md) | The same |
| [Debug and measure](https://nodejs-mobile-reborn.github.io/docs/guides/debug-and-measure.md) | Set `NODE_OPTIONS` with the `env` option. The working directory on iOS is `Documents` |
| [Certificates and local networks](https://nodejs-mobile-reborn.github.io/docs/guides/certificates-and-local-networks.md) | Set `NODE_EXTRA_CA_CERTS` with the `env` option |
| [A server and the background](https://nodejs-mobile-reborn.github.io/docs/guides/keep-a-server-working-after-the-app-was-in-the-background.md) | Call [`keepListening(server)`](https://nodejs-mobile-reborn.github.io/react-native/api-nodejs.md#keep-listening), nothing else |
| [Examples](https://nodejs-mobile-reborn.github.io/docs/examples.md) | The same scripts with the other bridge |

[Packages with native code](https://nodejs-mobile-reborn.github.io/react-native/native-packages.md) are simpler here than in the library: the build compiles them by itself.

## An example

The [database](https://nodejs-mobile-reborn.github.io/docs/examples.md#a-database) from the library docs, in React Native:

```js title="nodejs-assets/nodejs-project/main.js"
const { DatabaseSync } = require('node:sqlite');
const { channel } = require('nodejs-mobile-react-native-reborn/rn-bridge');

const database = new DatabaseSync('notes.db');
database.exec('CREATE TABLE IF NOT EXISTS notes (id INTEGER PRIMARY KEY, text TEXT NOT NULL)');

const insert = database.prepare('INSERT INTO notes (text) VALUES (?)');
const newest = database.prepare('SELECT id, text FROM notes ORDER BY id DESC LIMIT 50');

channel.on('add-note', (text) => {
  insert.run(text);
  channel.post('notes', newest.all());
});
```

```tsx title="App.tsx"
useEffect(() => {
  const subscription = nodejs.channel.addListener('notes', setNotes);
  nodejs.start('main.js').catch(console.error);
  nodejs.channel.post('add-note', 'Buy milk');
  return () => subscription.remove();
}, []);
```
