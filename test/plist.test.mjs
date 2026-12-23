import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';

const require = createRequire(import.meta.url);
// Resolve the same CommonJS dependency used by Expo's xcode tooling.
const requireFromXcode = createRequire(require.resolve('xcode'));
const plist = requireFromXcode('simple-plist');

test('xcode plist dependency still reads and writes XML model metadata', () => {
  const directory = mkdtempSync(join(tmpdir(), 'expo-plist-'));
  try {
    const path = join(directory, '.xccurrentversion');
    const data = { _XCCurrentVersionName: 'Model.xcdatamodel' };
    plist.writeFileSync(path, data);
    assert.deepEqual(plist.readFileSync(path), data);
    assert.deepEqual(plist.parse(plist.stringify(data)), data);
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
});
