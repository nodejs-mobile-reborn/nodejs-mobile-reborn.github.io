"use strict";(self.rspackChunknodejs_mobile_reborn_website=self.rspackChunknodejs_mobile_reborn_website||[]).push([["jf"],{LS(e,a,i){i.N(a);var s=i.r("X"),n=i.r("l");function r(e){let a={a:"a",code:"code",h1:"h1",h2:"h2",h3:"h3",li:"li",p:"p",strong:"strong",ul:"ul",...n.R(),...e.components};return s.jsxs(s.Fragment,{children:[s.jsxs(a.h1,{id:"changelog",children:[s.jsx(a.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#changelog",children:"#"}),"Changelog"]}),`
`,s.jsxs(a.p,{children:["What changed in the library for Android and iOS, and in the ",s.jsx(a.a,{href:"/react-native/index.html",children:"React Native package"}),". From 1.5.0 on, both have the same version."]}),`
`,s.jsxs(a.h2,{id:"110-2027-01-02",children:[s.jsx(a.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#110-2027-01-02",children:"#"}),"1.1.0 (2027-01-02)"]}),`
`,s.jsxs(a.ul,{children:[`
`,s.jsxs(a.li,{children:[s.jsx(a.strong,{children:"A quarter smaller."})," On arm64 phones Node.js takes up 61 instead of 80 MB on Android, and 55 instead of 75 MB on iOS. Compressed, as in the download of an app, it is 23 instead of 28 MB, and 20 instead of 26 MB. It starts about 5% faster on a Galaxy S24, and uses less memory."]}),`
`,s.jsxs(a.li,{children:[s.jsxs(a.strong,{children:[s.jsx(a.code,{children:".ts"})," files no longer run as they are."]})," ",s.jsx(a.a,{href:"/docs/guides/typescript.html",children:"Compile them"})," before you build the app."]}),`
`,s.jsxs(a.li,{children:[s.jsx(a.code,{children:"Intl.DisplayNames"})," has the names of countries, languages, scripts and currencies in all ",s.jsx(a.a,{href:"/docs/guides/languages.html",children:"16 languages"}),". Before, it only gave back the codes."]}),`
`,s.jsxs(a.li,{children:["The library exports only Node-API, libuv, and the public functions of V8 and Node.js. ",s.jsx(a.a,{href:"/docs/guides/packages-with-native-code.html",children:"Packages with native code"})," that used the OpenSSL, SQLite or zlib inside it have to bring their own."]}),`
`,s.jsxs(a.li,{children:["For crash reports of iOS, each release has the file ",s.jsx(a.code,{children:"ios-symbols-<version>.zip"}),". ",s.jsx(a.a,{href:"/docs/guides/debug-and-measure.html",children:"Guides"})," says what to do with it."]}),`
`]}),`
`,s.jsxs(a.h2,{id:"101-2026-12-31",children:[s.jsx(a.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#101-2026-12-31",children:"#"}),"1.0.1 (2026-12-31)"]}),`
`,s.jsxs(a.ul,{children:[`
`,s.jsxs(a.li,{children:[s.jsx(a.strong,{children:"Android apps get the library from Maven Central"}),", with one line in ",s.jsx(a.code,{children:"build.gradle.kts"}),". Before, they needed a repository of their own in the settings of Gradle. You can still ",s.jsx(a.a,{href:"/docs/guides/android-without-maven-central.html",children:"take it from GitHub"}),"."]}),`
`,s.jsx(a.li,{children:"The library itself is the same as in 1.0.0."}),`
`]}),`
`,s.jsxs(a.h2,{id:"100-2026-12-30",children:[s.jsx(a.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#100-2026-12-30",children:"#"}),"1.0.0 (2026-12-30)"]}),`
`,s.jsx(a.p,{children:"The first release, with Node.js 26."}),`
`,s.jsxs(a.ul,{children:[`
`,s.jsx(a.li,{children:"Runs your script and its npm packages inside an app, on a thread of its own. Needs Android 7.0 or iOS 16.5, or newer."}),`
`,s.jsxs(a.li,{children:["The script and the app send each other messages, with ",s.jsx(a.code,{children:"on"}),", ",s.jsx(a.code,{children:"off"})," and ",s.jsx(a.code,{children:"send"})," in JavaScript, and ",s.jsx(a.code,{children:"NodeRuntime"})," in Kotlin, Java and Swift."]}),`
`,s.jsxs(a.li,{children:["The app keeps running when Node.js ends, also after ",s.jsx(a.code,{children:"process.exit()"})," or an uncaught error. ",s.jsx(a.code,{children:"onExit"})," tells it the exit code."]}),`
`,s.jsx(a.li,{children:"For iOS, the library comes with the Swift Package Manager or CocoaPods, and brings its own privacy manifest for the App Store."}),`
`,s.jsxs(a.li,{children:[s.jsx(a.a,{href:"/docs/guides/packages-with-native-code.html",children:"Packages with native code"})," work after you have compiled them for the phone."]}),`
`,s.jsxs(a.li,{children:[s.jsx(a.code,{children:"Intl"})," knows ",s.jsx(a.a,{href:"/docs/guides/languages.html",children:"16 languages"})," with all their regions."]}),`
`,s.jsxs(a.li,{children:[s.jsx(a.a,{href:"/docs/guides/webassembly-on-ios.html",children:"WebAssembly on iOS"})," runs through a replacement in JavaScript, with limits."]}),`
`,s.jsx(a.li,{children:"New LTS versions of Node.js are built, tested and released automatically."}),`
`]}),`
`,s.jsxs(a.h2,{id:"react-native-package-before-150",children:[s.jsx(a.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#react-native-package-before-150",children:"#"}),"React Native package before 1.5.0"]}),`
`,s.jsx(a.p,{children:"It had versions of its own then."}),`
`,s.jsxs(a.h3,{id:"react-native-package-040",children:[s.jsx(a.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#react-native-package-040",children:"#"}),"React Native package 0.4.0"]}),`
`,s.jsxs(a.ul,{children:[`
`,s.jsxs(a.li,{children:["New function ",s.jsx(a.a,{href:"/react-native/api-nodejs.html#keep-listening",children:s.jsx(a.code,{children:"keepListening(server)"})}),` for the Node.js project. When an iPhone is locked
while the app is in the background, iOS takes the ports of the app away, and the server refuses every connection from
then on. This opens it again when the app comes back`]}),`
`,s.jsxs(a.li,{children:["The README explains how to find ",s.jsx(a.a,{href:"/react-native/api-nodejs.html#slow-code",children:"slow code on iOS"})," with a CPU profile"]}),`
`]}),`
`,s.jsxs(a.h3,{id:"react-native-package-030",children:[s.jsx(a.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#react-native-package-030",children:"#"}),"React Native package 0.3.0"]}),`
`,s.jsxs(a.ul,{children:[`
`,s.jsxs(a.li,{children:[s.jsx(a.code,{children:"dns.resolve()"}),", ",s.jsx(a.code,{children:"dns.resolveMx()"})," and the similar functions work on Android. They failed with ",s.jsx(a.code,{children:"ECONNREFUSED"}),`, because
Node.js did not know the DNS servers of the phone. This adds the permission `,s.jsx(a.code,{children:"ACCESS_NETWORK_STATE"}),`, which does not ask
the user anything`]}),`
`,s.jsxs(a.li,{children:[s.jsxs(a.strong,{children:["Node.js no longer runs ",s.jsx(a.code,{children:".ts"})," files"]}),`, which saves 3 MB. Compile them to JavaScript before you build the app, as the
`,s.jsx(a.a,{href:"/docs/guides/typescript.html",children:"guide"})," shows"]}),`
`,s.jsxs(a.li,{children:["Node.js takes up a quarter less space on the device: 61 instead of 80 MB on Android (",s.jsx(a.code,{children:"arm64-v8a"}),`)
and 55 instead of 75 MB on iOS. The download of the app gets 5 to 6 MB smaller`]}),`
`,s.jsxs(a.li,{children:[s.jsx(a.code,{children:"Intl.DisplayNames"})," has the names of countries, languages, scripts and currencies in all 16 languages"]}),`
`,s.jsx(a.li,{children:`Native addons can only use Node-API, libuv and the public functions of V8 and Node.js. Functions of other libraries
inside Node.js, such as OpenSSL and zlib, are no longer visible to them`}),`
`,s.jsxs(a.li,{children:[`Releases of the library have symbols for crash reports
`,s.jsx(a.a,{href:"/docs/guides/debug-and-measure.html",children:"of iOS"})," too"]}),`
`,s.jsxs(a.li,{children:["Faster starts: Node.js now keeps ",s.jsx(a.a,{href:"/react-native/api-nodejs.html#compile-cache",children:"compiled code"}),` for the next start. Until now it only did so
when it ended, which hardly ever happens on a phone. Loading Express and socket.io takes 70 instead of 84 ms on a
Galaxy S24`]}),`
`,s.jsxs(a.li,{children:[s.jsx(a.code,{children:"react"})," and ",s.jsx(a.code,{children:"react-native"}),` are optional peer dependencies. A server project that installs this package for the types of
the bridge gets no warnings about them, and npm does not install them there`]}),`
`,s.jsx(a.li,{children:"Node.js 26.15.1, from nodejs-mobile-reborn 1.1.0"}),`
`]}),`
`,s.jsxs(a.h3,{id:"react-native-package-020",children:[s.jsx(a.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#react-native-package-020",children:"#"}),"React Native package 0.2.0"]}),`
`,s.jsxs(a.ul,{children:[`
`,s.jsxs(a.li,{children:[`Node.js 26.15.1 instead of 24.24.0, from
`,s.jsx(a.a,{href:"https://github.com/unofficialmohit/nodejs-mobile-reborn",rel:"noopener noreferrer",target:"_blank",children:"nodejs-mobile-reborn"})," instead of digidem/nodejs-mobile"]}),`
`,s.jsxs(a.li,{children:[s.jsx(a.strong,{children:"iOS 16.5 or newer is required"}),`, because Node.js 26 needs it. The README explains
`,s.jsx(a.a,{href:"/react-native/installation.html#minimum-version-of-ios",children:"how to set it"})]}),`
`,s.jsxs(a.li,{children:[s.jsx(a.code,{children:"Intl"})," knows 16 languages instead of only English"]}),`
`,s.jsxs(a.li,{children:["There is no ",s.jsx(a.code,{children:"lite"})," flavor anymore. Apps that have it in their ",s.jsx(a.code,{children:"package.json"})," get the full Node.js and a warning"]}),`
`,s.jsx(a.li,{children:"The library for Android is downloaded from Maven Central, or from GitHub if that does not work"}),`
`,s.jsxs(a.li,{children:[s.jsx(a.code,{children:"NODEJS_MOBILE_MIRROR"})," also needs the archive with the headers of Node.js"]}),`
`]}),`
`,s.jsxs(a.h3,{id:"react-native-package-012",children:[s.jsx(a.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#react-native-package-012",children:"#"}),"React Native package 0.1.2"]}),`
`,s.jsxs(a.ul,{children:[`
`,s.jsxs(a.li,{children:["In the Node.js project, ",s.jsx(a.code,{children:"app"})," and ",s.jsx(a.code,{children:"channel"})," can also be imported from ",s.jsx(a.code,{children:"nodejs-mobile-react-native-reborn/rn-bridge"})]}),`
`,s.jsxs(a.li,{children:["Corrections in the README and in the description of the ",s.jsx(a.code,{children:"args"})," option"]}),`
`]}),`
`,s.jsxs(a.h3,{id:"react-native-package-011",children:[s.jsx(a.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#react-native-package-011",children:"#"}),"React Native package 0.1.1"]}),`
`,s.jsxs(a.ul,{children:[`
`,s.jsx(a.li,{children:"No changes to the library. First release that is published from GitHub."}),`
`]}),`
`,s.jsxs(a.h3,{id:"react-native-package-010",children:[s.jsx(a.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#react-native-package-010",children:"#"}),"React Native package 0.1.0"]}),`
`,s.jsx(a.p,{children:"First release."}),`
`,s.jsxs(a.ul,{children:[`
`,s.jsxs(a.li,{children:["Node.js 24.24.0 for Android (",s.jsx(a.code,{children:"arm64-v8a"}),", ",s.jsx(a.code,{children:"armeabi-v7a"}),", ",s.jsx(a.code,{children:"x86_64"}),") and iOS (devices and arm64 simulators)"]}),`
`,s.jsx(a.li,{children:"TurboModule for the New Architecture, React Native 0.76 and newer"}),`
`,s.jsxs(a.li,{children:["API of ",s.jsx(a.code,{children:"nodejs-mobile-react-native"}),", plus ",s.jsx(a.code,{children:"args"})," and ",s.jsx(a.code,{children:"env"})," options, ",s.jsx(a.code,{children:"isRunning"}),", ",s.jsx(a.code,{children:"addExitListener"}),", ",s.jsx(a.code,{children:"once"})," and ",s.jsx(a.code,{children:"BigInt"}),`
support`]}),`
`,s.jsx(a.li,{children:"The app keeps running when Node.js ends"}),`
`,s.jsx(a.li,{children:"Native addons are compiled or taken from prebuilt files during the build of the app"}),`
`,s.jsxs(a.li,{children:[s.jsx(a.code,{children:"full"})," and ",s.jsx(a.code,{children:"lite"})," flavors of Node.js"]}),`
`,s.jsx(a.li,{children:"CocoaPods and, with React Native 0.89 or newer, Swift Package Manager"}),`
`,s.jsx(a.li,{children:"Support for 16 KB memory pages on Android"}),`
`]})]})}function d(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:a}={...n.R(),...e.components};return a?(n.R(),s.jsx(a,{...e,children:s.jsx(r,{...e})})):r(e)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["docs%2Fchangelog.md"]={toc:[{id:"110-2027-01-02",text:"1.1.0 (2027-01-02)",depth:2},{id:"101-2026-12-31",text:"1.0.1 (2026-12-31)",depth:2},{id:"100-2026-12-30",text:"1.0.0 (2026-12-30)",depth:2},{id:"react-native-package-before-150",text:"React Native package before 1.5.0",depth:2},{id:"react-native-package-040",text:"React Native package 0.4.0",depth:3},{id:"react-native-package-030",text:"React Native package 0.3.0",depth:3},{id:"react-native-package-020",text:"React Native package 0.2.0",depth:3},{id:"react-native-package-012",text:"React Native package 0.1.2",depth:3},{id:"react-native-package-011",text:"React Native package 0.1.1",depth:3},{id:"react-native-package-010",text:"React Native package 0.1.0",depth:3}],title:"Changelog",headingTitle:"Changelog",frontmatter:{}},i.d(a,{},{default:d})}}]);