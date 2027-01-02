> For AI agents: the complete documentation index is available at https://nodejs-mobile-reborn.github.io/llms.txt, the full documentation bundle is available at https://nodejs-mobile-reborn.github.io/llms-full.txt.

# Stop Node.js

`NodeRuntime.stop()` ends Node.js as if the script had called `process.exit()`. Messages sent before it are delivered first, and `process.on('exit')` runs. `onExit` then gives the exit code. Work that takes time to finish, such as closing a database, needs a message of your own that the script answers with `process.exit()`.

Node.js cannot start a second time in the same process. If you only want to pause, send a message and have the script stop its timers and servers.

A script that never returns to the event loop, such as `while (true) {}`, cannot be stopped this way. Run code like that in a `Worker`, which has `terminate()`.
