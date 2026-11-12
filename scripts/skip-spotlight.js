// Tell macOS Spotlight not to index node_modules.
//
// A Next.js install is ~23,000 files. Spotlight opens and parses every one of
// them, and re-does it on each install. Across a laptop full of client builds
// that was ~386,000 files being indexed, which is a real and recurring drag.
// A zero-byte .metadata_never_index at the root of a folder makes mdworker
// skip the whole tree. Your own source files stay searchable.
//
// Runs on postinstall. No-ops off macOS (Vercel's builders are Linux) and
// never fails the install.
const fs = require('fs')

try {
  if (process.platform !== 'darwin') process.exit(0)
  fs.closeSync(fs.openSync('node_modules/.metadata_never_index', 'w'))
} catch {
  // nothing here is worth failing an install over
}
