> For AI agents: the complete documentation index is available at https://nodejs-mobile-reborn.github.io/llms.txt, the full documentation bundle is available at https://nodejs-mobile-reborn.github.io/llms-full.txt.

# Android

## Requirements

- Android 7.0 (API 24) or newer
- A processor of the type `arm64-v8a`, `armeabi-v7a` or `x86_64`. That covers phones, tablets and the emulator. The old `x86` emulators are not supported.

The library supports devices with 16 KB memory pages, which Google Play requires.

## Install

The library is on Maven Central. Add it in the `build.gradle` file of the app:

**Kotlin**

```kotlin title="app/build.gradle.kts"
android {
    defaultConfig {
        minSdk = 24
    }
    androidResources {
        // By default Android leaves out files that start with "." and folders
        // that start with "_", and some npm packages have those.
        ignoreAssetsPattern = "!.git"
    }
}

dependencies {
    implementation("io.github.unofficialmohit:nodejs-mobile-reborn:1.1.0")
}
```

**Groovy**

```groovy title="app/build.gradle"
android {
    defaultConfig {
        minSdk 24
    }
    androidResources {
        // By default Android leaves out files that start with "." and folders
        // that start with "_", and some npm packages have those.
        ignoreAssetsPattern '!.git'
    }
}

dependencies {
    implementation 'io.github.unofficialmohit:nodejs-mobile-reborn:1.1.0'
}
```

Gradle finds it if `settings.gradle.kts` has `mavenCentral()` in its `repositories`, as every new project does. You can also [take it from GitHub](https://nodejs-mobile-reborn.github.io/docs/guides/android-without-maven-central.md).

## Add your project

Put the [`nodejs-project` folder](https://nodejs-mobile-reborn.github.io/docs/project.md) in `app/src/main/assets/`. The library copies it out of the app package at the first start after each install or update, because Node.js can only read ordinary files.

## Start Node.js

**Kotlin**

```kotlin
import nodejs.mobile.reborn.NodeRuntime

class MyApplication : Application() {
    override fun onCreate() {
        super.onCreate()
        NodeRuntime.onExit { code -> Log.w("MyApp", "Node.js ended with code $code") }
        NodeRuntime.start(this, "main.js", "--verbose") // process.argv[2] is --verbose
    }
}
```

**Java**

```java
import nodejs.mobile.reborn.NodeRuntime;

public class MyApplication extends Application {
    @Override
    public void onCreate() {
        super.onCreate();
        NodeRuntime.onExit(code -> Log.w("MyApp", "Node.js ended with code " + code));
        NodeRuntime.start(this, "main.js", "--verbose"); // process.argv[2] is --verbose
    }
}
```

Node.js can start once per process. An activity is created again when the phone turns, so `Application.onCreate` is a good place.

## Listen in an activity

Listeners run on the main thread, so they can change views directly. Remove them when the activity is gone:

```kotlin
class MainActivity : AppCompatActivity() {
    private val onGreeting = NodeRuntime.MessageListener { message -> textView.text = message }

    override fun onStart() {
        super.onStart()
        NodeRuntime.on("greeting", onGreeting)
        NodeRuntime.send("name", "Android")
    }

    override fun onStop() {
        NodeRuntime.off("greeting", onGreeting)
        super.onStop()
    }
}
```

## Output

`console.log` and errors go to Logcat under the tag `node`:

```sh
adb logcat -s node
```

## Permissions

The library adds `INTERNET` and `ACCESS_NETWORK_STATE`. Neither asks the user anything.

## App size

Node.js takes up 57 to 61 MB on a phone, depending on its processor. Publish an App Bundle, so that every user gets only the files for their own phone.

## In the background

Android may freeze an app in the background or end its process, and Node.js with it. To keep running there, use a foreground service.

## See also

- [Android API](https://nodejs-mobile-reborn.github.io/docs/api/android.md)
- [Debug and measure](https://nodejs-mobile-reborn.github.io/docs/guides/debug-and-measure.md)
- [Packages with native code](https://nodejs-mobile-reborn.github.io/docs/guides/packages-with-native-code.md)
