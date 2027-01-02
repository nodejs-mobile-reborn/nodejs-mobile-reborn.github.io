> For AI agents: the complete documentation index is available at https://nodejs-mobile-reborn.github.io/llms.txt, the full documentation bundle is available at https://nodejs-mobile-reborn.github.io/llms-full.txt.

# Android without Maven Central

Each release on GitHub has the same AAR as a file. To let Gradle take it from there, add this to the `repositories` in `settings.gradle.kts`:

```kotlin
ivy {
    url = uri("https://github.com/unofficialmohit/nodejs-mobile-reborn/releases/download")
    patternLayout { artifact("[revision]/[module]-[revision].[ext]") }
    metadataSources { artifact() }
    content { includeModule("nodejs.mobile.reborn", "nodejs-mobile-reborn") }
}
```

The library has another name there. In the app's `build.gradle.kts`:

```kotlin
implementation("nodejs.mobile.reborn:nodejs-mobile-reborn:1.1.0@aar")
```

Both names stand for the same library, so use only one of them in an app.
