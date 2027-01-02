> For AI agents: the complete documentation index is available at https://nodejs-mobile-reborn.github.io/llms.txt, the full documentation bundle is available at https://nodejs-mobile-reborn.github.io/llms-full.txt.

# Configuration

## Settings

All settings are optional and belong in the `package.json` of your app:

```json title="package.json"
{
  "nodejs-mobile": {
    "projectDir": "nodejs-assets/nodejs-project",
    "skipAddons": []
  }
}
```

| Setting | Description |
| - | - |
| `projectDir` | The Node.js project, relative to the `package.json` |
| `skipAddons` | Names of packages that are not compiled |

## Environment variables of the build

| Variable | Description |
| - | - |
| `NODE_BINARY` | The Node.js executable of your computer |
| `NODEJS_MOBILE_CACHE_DIR` | Where downloads are kept |
| `NODEJS_MOBILE_MIRROR` | A URL to download all files from, instead of Maven Central, GitHub and nodejs.org |
| `NODEJS_MOBILE_BUILD_NATIVE_MODULES` | `0` turns off compiling native addons |

These are for your computer.

## Environment variables of Node.js

To set variables for the script on the phone, use the [`env` option of `start`](https://nodejs-mobile-reborn.github.io/react-native/api-react-native.md#start):

```ts
nodejs.start('main.js', { env: { NODE_DISABLE_COMPILE_CACHE: '1' } });
```

| Variable | Description |
| - | - |
| `NODE_DISABLE_COMPILE_CACHE` | `1` turns off the [cache for compiled code](https://nodejs-mobile-reborn.github.io/react-native/api-nodejs.md#compile-cache) |
| `NODE_COMPILE_CACHE` | Another folder for that cache. The package sets it to the cache directory of the app |
| `NODE_OPTIONS` | [Options of Node.js](https://nodejs-mobile-reborn.github.io/docs/api/environment.md#useful-options), such as a limit for the memory |

The library has [more of them](https://nodejs-mobile-reborn.github.io/docs/api/environment.md#useful-variables).
