// Only the explicitly approved, manual signing workflow uses this config.
const { build } = require('../package.json');
const { identity: _unsignedIdentity, ...mac } = build.mac;
module.exports = {
  ...build,
  forceCodeSigning: true,
  directories: { ...build.directories, output: 'release-macos-signed' },
  mac: { ...mac, hardenedRuntime: true, notarize: true },
  dmg: { ...build.dmg, sign: true }
};
