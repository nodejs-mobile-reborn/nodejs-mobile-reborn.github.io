> For AI agents: the complete documentation index is available at https://nodejs-mobile-reborn.github.io/llms.txt, the full documentation bundle is available at https://nodejs-mobile-reborn.github.io/llms-full.txt.

# TypeScript

Turn TypeScript into JavaScript on your computer, and put only the result in the app: one file with your code and every package it uses. The phone needs no compiler and no `node_modules`.

Packages written in TypeScript need nothing special. Nearly all are published as JavaScript. If one contains only `.ts` files, such as a library of your own, these steps are the way to use it, because Node.js refuses `.ts` files in `node_modules`.

The example is a server with Express.

**Step 1: Make a folder for the TypeScript.** It stays outside `nodejs-project`, so that it does not end up in the app.

```
my-server/            your TypeScript
  package.json
  tsconfig.json
  src/main.ts
nodejs-project/       goes into the app
  main.js             made in step 5
```

**Step 2: Install the packages and the tools.** For a library of your own, add `npm install ../my-library`.

```sh
mkdir -p my-server/src nodejs-project && cd my-server
npm init -y
npm install express
npm install --save-dev typescript esbuild @types/node @types/express
```

**Step 3: Describe the project to TypeScript.** This is `tsconfig.json`:

```json
{
  "compilerOptions": {
    "target": "esnext",
    "module": "esnext",
    "moduleResolution": "bundler",
    "types": ["node"],
    "strict": true,
    "skipLibCheck": true
  },
  "include": ["src"]
}
```

And this is `src/nodejs-mobile-reborn.d.ts`, for the module that is built into this library:

```ts
declare module 'nodejs-mobile-reborn' {
  export function on(channel: string, listener: (message: string) => void): void;
  export function off(channel: string, listener: (message: string) => void): void;
  export function send(channel: string, message: string): void;
}
```

**Step 4: Write the script,** `src/main.ts`:

```ts
import express from 'express';
import * as app from 'nodejs-mobile-reborn';

const server = express();
server.get('/', (request, response) => {
  response.json({ text: 'Hello from the phone' });
});
server.listen(3000, '127.0.0.1', () => app.send('ready', 'http://127.0.0.1:3000'));
```

**Step 5: Build it.** The first command is needed only once:

```sh
npm pkg set scripts.build="tsc --noEmit && esbuild src/main.ts --bundle --platform=node --target=node26 --external:nodejs-mobile-reborn --outfile=../nodejs-project/main.js"
npm run build
```

`tsc` finds mistakes in the types and stops the build. `esbuild` makes the file and does not check anything.

**Step 6: Start `main.js`** from your app, as [the quick start](https://nodejs-mobile-reborn.github.io/docs/quick-start.md) shows. Run `npm run build` again after each change, before you build the app. On a computer, `main.js` does not start, because `nodejs-mobile-reborn` exists only in the app.

Some projects need more:

- **Files that the script reads,** such as `public` or `views`, are not in `main.js`. Copy them to `nodejs-project` and open them with `path.join(__dirname, 'public')`.
- **Packages with native code** cannot be in `main.js` either. Add `--external:<package>` for each one, install it in `nodejs-project`, and read [the next section](https://nodejs-mobile-reborn.github.io/docs/guides/packages-with-native-code.md).
- **Decorators that need the types,** as in NestJS and TypeORM. `esbuild` leaves the types out, so let `tsc` compile first. Add `"experimentalDecorators": true`, `"emitDecoratorMetadata": true`, `"rootDir": "src"` and `"outDir": "build"` to `tsconfig.json`. In the build command, replace `tsc --noEmit` with `tsc` and `src/main.ts` with `build/main.js`.
- **Errors that name the line in the TypeScript.** Add `--sourcemap` to `esbuild`, and set `NODE_OPTIONS` to `--enable-source-maps` before `start`.

## `.ts` files do not run on the phone

Node.js on a computer can run a `.ts` file as it is, by ignoring the types. Since version 1.1.0 of this library, it cannot do so on a phone. The part that does it, Amaro, took 3 MB in every app, and the build above makes it unnecessary. You see one of these errors:

- `ERR_UNKNOWN_FILE_EXTENSION` from `import`
- `SyntaxError` from `require`, or if the `.ts` file is the script that you start
- `ERR_NO_TYPESCRIPT` from `module.stripTypeScriptTypes()`

`process.features.typescript` is `false`. Versions up to 1.0.1 run `.ts` files.
