> For AI agents: the complete documentation index is available at https://nodejs-mobile-reborn.github.io/llms.txt, the full documentation bundle is available at https://nodejs-mobile-reborn.github.io/llms-full.txt.

# WebAssembly on iOS

Apple does not allow a JIT compiler, and WebAssembly needs one, so a replacement written in JavaScript runs it. Loading, importing `.wasm` files and calling functions all work, but slowly. These do not: SIMD, threads, exceptions, promise integration, `node:wasi`, WebAssembly inside a `vm` context, and sending a compiled `WebAssembly.Module` to a worker. For the last one, send the bytes and compile them there. Android has the real thing.
