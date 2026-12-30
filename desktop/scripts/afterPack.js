// Embed the app icon and version info into the exe without needing Wine (pure-JS PE editing).
const fs = require('fs');
const path = require('path');

exports.default = async function afterPack(context) {
  if (context.electronPlatformName !== 'win32') return;
  const ResEdit = await import('resedit');
  const R = ResEdit.default || ResEdit;
  const exePath = path.join(context.appOutDir, `${context.packager.appInfo.productFilename}.exe`);
  const exe = R.NtExecutable.from(fs.readFileSync(exePath), { ignoreCert: true });
  const res = R.NtExecutableResource.from(exe);

  const iconFile = R.Data.IconFile.from(fs.readFileSync(path.join(__dirname, '..', 'build', 'icon.ico')));
  const groups = R.Resource.IconGroupEntry.fromEntries(res.entries);
  const target = groups[0] || { id: 1, lang: 1033 };
  R.Resource.IconGroupEntry.replaceIconsForResource(res.entries, target.id, target.lang, iconFile.icons.map((i) => i.data));

  const version = context.packager.appInfo.version;
  const [a, b, c] = version.split('.').map((n) => parseInt(n, 10) || 0);
  const vi = R.Resource.VersionInfo.fromEntries(res.entries)[0] || R.Resource.VersionInfo.createEmpty();
  vi.setFileVersion(a, b, c, 0);
  vi.setProductVersion(a, b, c, 0);
  const langs = vi.getAllLanguagesForStringValues();
  const lang = langs[0] || { lang: 1033, codepage: 1200 };
  vi.setStringValues(lang, {
    FileDescription: 'M3R4K1 — meraki blues',
    ProductName: 'M3R4K1',
    CompanyName: 'M3R4K1',
    LegalCopyright: 'M3R4K1',
    OriginalFilename: 'M3R4K1.exe',
    InternalName: 'M3R4K1',
    FileVersion: version,
    ProductVersion: version,
  });
  vi.outputToResourceEntries(res.entries);
  res.outputResource(exe);
  fs.writeFileSync(exePath, Buffer.from(exe.generate()));
  console.log(`  • afterPack: icon + version info written to ${path.basename(exePath)} (icon group ${target.id})`);
};
