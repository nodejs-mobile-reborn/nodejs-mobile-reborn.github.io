> For AI agents: the complete documentation index is available at https://nodejs-mobile-reborn.github.io/llms.txt, the full documentation bundle is available at https://nodejs-mobile-reborn.github.io/llms-full.txt.

# Keep a server working after the app was in the background

When an iPhone is locked while the app is in the background, iOS takes the listening ports of the app away. Node.js is not told: when the app comes back, the server looks fine to the script, but every connection is refused. Open it again:

```js
const app = require('nodejs-mobile-reborn');
const server = require('node:http').createServer(handler);
server.listen(3000, '127.0.0.1');

app.on('foreground', () => {
  server.close(() => server.listen(3000, '127.0.0.1'));
  server.closeAllConnections();
});
```

```swift
NotificationCenter.default.addObserver(
    forName: UIApplication.willEnterForegroundNotification, object: nil, queue: .main
) { _ in NodeRuntime.send("foreground", "") }
```

To test it, open your app, go to the home screen, and lock the phone for at least a minute. Then return to the app and send a request. Without locking the phone, the port stays open, even after some minutes in another app.

Android may freeze an app in the background or end its process. To keep running there, use a foreground service.
