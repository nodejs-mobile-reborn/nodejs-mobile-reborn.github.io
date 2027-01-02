> For AI agents: the complete documentation index is available at https://nodejs-mobile-reborn.github.io/llms.txt, the full documentation bundle is available at https://nodejs-mobile-reborn.github.io/llms-full.txt.

# Certificates and local networks

- **A certificate of your own**, or one that a company installed on the phone, is not trusted by itself. Name its file in `NODE_EXTRA_CA_CERTS` before `start`.
- **iOS asks the user** before an app may reach other devices in the local network. Say why in `NSLocalNetworkUsageDescription` in the app's `Info.plist`. Multicast, which mDNS packages use, also needs an entitlement from Apple.
