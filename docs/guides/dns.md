> For AI agents: the complete documentation index is available at https://nodejs-mobile-reborn.github.io/llms.txt, the full documentation bundle is available at https://nodejs-mobile-reborn.github.io/llms-full.txt.

# DNS

`fetch`, `http` and `dns.lookup()` ask the system and always work. `dns.resolve()` and similar functions, which `mongodb+srv://` addresses also need, ask the phone's DNS servers directly. Node.js reads that list once. After a change of network, make a new one with `new dns.Resolver()`.
