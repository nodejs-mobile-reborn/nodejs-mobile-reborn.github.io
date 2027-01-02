> For AI agents: the complete documentation index is available at https://nodejs-mobile-reborn.github.io/llms.txt, the full documentation bundle is available at https://nodejs-mobile-reborn.github.io/llms-full.txt.

# Languages

`Intl` formats dates, numbers and lists in Arabic, Bengali, Chinese, English, French, German, Hindi, Indonesian, Italian, Japanese, Korean, Portuguese, Russian, Spanish, Turkish and Urdu, with all their regions, such as `en-IN`, `es-MX` and `zh-TW`. Any other language gives English. Time zones are complete, and `Intl.Segmenter` splits text of any language. `Intl.DisplayNames` has the names of countries, languages, scripts and currencies in the languages above, since version 1.1.0:

```js
new Intl.DisplayNames('en', { type: 'region' }).of('IN'); // India
new Intl.DisplayNames('hi', { type: 'region' }).of('IN'); // भारत
new Intl.DisplayNames('de', { type: 'language' }).of('pt-BR'); // Brasilianisches Portugiesisch
```

Without a language, `Intl` and `toLocaleString()` use US English, because Node.js does not know which language the phone is set to. Send it to your script and name it there:

```kotlin
NodeRuntime.send("language", Locale.getDefault().toLanguageTag()) // Android
```

```swift
NodeRuntime.send("language", Locale.preferredLanguages[0]) // iOS
```

```js
app.on('language', (language) => {
  console.log(new Date().toLocaleDateString(language, { dateStyle: 'full' }));
});
```

All other languages would add 25 MB to every app. If yours needs them, find the release for the version in `process.versions.icu` on the [ICU page](https://github.com/unicode-org/icu/releases), and take the `.dat` file out of `icu4c-<version>-data-bin-l.zip`. Put it in a folder on the phone, and name that folder in the environment variable `NODE_ICU_DATA` before `start`. The file has to match the version exactly: with a different one Node.js does not start, so replace it when you update this library.

Unicode itself, such as `\p{Letter}` in a regular expression, works for every language.

`TextDecoder` does not know the older Asian encodings, such as `shift_jis` and `gbk`. The npm package `iconv-lite` does.

On Android, `process.env.TZ` has no effect: local time always follows the time zone of the phone.
