// After `npx cap add android`: icons, permissions, version, signing, and a few safety settings.
import fs from 'node:fs';
import path from 'node:path';
const A = 'android/app';
const must = (s, find, what) => { if (!s.includes(find)) throw new Error(`patch-android: couldn't find ${what}`); };

// version: from package.json ("3.0.0" → "3.0.<build number>"), build number from the CI run
const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));
const run = Number(process.env.BUILD_NUMBER || 1);
const [maj, min] = pkg.version.split('.');
const versionName = `${maj}.${min}.${run}`;
const versionCode = 1000 + run;

let g = fs.readFileSync(`${A}/build.gradle`, 'utf8');
must(g, 'versionCode 1', 'versionCode'); must(g, 'versionName "1.0"', 'versionName'); must(g, 'buildTypes {', 'buildTypes');
g = g.replace('versionCode 1', `versionCode ${versionCode}`).replace('versionName "1.0"', `versionName "${versionName}"`);
g = g.replace('minifyEnabled true', 'minifyEnabled false');
// always signed with the same key, so every new version installs over the old one and keeps everything
g = g.replace('    buildTypes {', `    signingConfigs {
        release {
            storeFile file(System.getenv("M3_KEYSTORE") ?: "missing.jks")
            storePassword System.getenv("M3_KEYSTORE_PASS") ?: ""
            keyAlias System.getenv("M3_KEY_ALIAS") ?: "m3r4k1"
            keyPassword System.getenv("M3_KEYSTORE_PASS") ?: ""
        }
    }
    buildTypes {`);
g = g.replace(/release \{\n(\s*)minifyEnabled false/, (m, sp) => `release {\n${sp}signingConfig signingConfigs.release\n${sp}minifyEnabled false`);
must(g, 'signingConfig signingConfigs.release', 'release signing');
fs.writeFileSync(`${A}/build.gradle`, g);

// manifest: camera (scan the computer's code), no cloud backup of the app's data (privacy)
const mp = `${A}/src/main/AndroidManifest.xml`;
let m = fs.readFileSync(mp, 'utf8');
must(m, 'android:allowBackup="true"', 'allowBackup');
m = m.replace('android:allowBackup="true"', 'android:allowBackup="false"\n        android:fullBackupContent="false"');
m = m.replace('<uses-permission android:name="android.permission.INTERNET" />', `<uses-permission android:name="android.permission.INTERNET" />
    <uses-permission android:name="android.permission.CAMERA" />
    <uses-permission android:name="android.permission.WAKE_LOCK" />
    <uses-feature android:name="android.hardware.camera" android:required="false" />`);
// the home-screen widget
must(m, '</application>', 'application end');
if (!m.includes('PlayerWidget')) m = m.replace('</application>', `    <receiver android:name=".PlayerWidget" android:exported="true" android:label="M3R4K1">
            <intent-filter><action android:name="android.appwidget.action.APPWIDGET_UPDATE" /></intent-filter>
            <meta-data android:name="android.appwidget.provider" android:resource="@xml/m3_widget_info" />
        </receiver>
        <receiver android:name=".WidgetActionReceiver" android:exported="false" />
    </application>`);
fs.writeFileSync(mp, m);

// icons, and a plain black start screen instead of Capacitor's logo
const res = `${A}/src/main/res`;
const copy = (from, to) => { for (const f of fs.readdirSync(from)) { const a = path.join(from, f), b = path.join(to, f); if (fs.statSync(a).isDirectory()) { fs.mkdirSync(b, { recursive: true }); copy(a, b); } else fs.copyFileSync(a, b); } };
copy('res', res);
copy('native/res', res);
const javaDir = `${A}/src/main/java/io/github/luvremak/m3r4k1`;
fs.mkdirSync(javaDir, { recursive: true });
copy('native/java', javaDir);
const black = fs.readFileSync('res-extra/splash.png');
for (const d of fs.readdirSync(res)) { const f = path.join(res, d, 'splash.png'); if (fs.existsSync(f)) fs.writeFileSync(f, black); }
console.log(`patched: ${versionName} (${versionCode})`);
fs.writeFileSync('version.txt', versionName);
