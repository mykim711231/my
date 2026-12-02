import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { snap, check as guardCheck, restore } from '../plugins/my/scripts/guard.mjs';

const tmp = (p) => fs.mkdtempSync(path.join(os.tmpdir(), p));
const read = (f) => fs.readFileSync(f, 'utf8');

test('편집 감시: 기록 파일 변경·새로 생긴 커밋 안 된 파일을 찾고 되돌린다', () => {
  const root = tmp('my-guard-t-');
  const g = (...a) => execFileSync('git', a, { cwd: root, stdio: 'ignore' });
  g('init', '-q');
  g('config', 'user.email', 't@t');
  g('config', 'user.name', 't');
  fs.writeFileSync(path.join(root, 'a.md'), 'A\n');
  fs.writeFileSync(path.join(root, 'b.md'), 'B\n');
  g('add', '.');
  g('commit', '-qm', 'init');
  fs.writeFileSync(path.join(root, 'a.md'), 'A2\n'); // 실행 전부터 커밋 안 된 변경
  const dir = snap({ cwd: root });
  assert.deepEqual(guardCheck(dir).changed, []);
  fs.writeFileSync(path.join(root, 'a.md'), 'A3\n');
  fs.writeFileSync(path.join(root, 'b.md'), 'B2\n');
  fs.writeFileSync(path.join(root, 'c.md'), 'C\n');
  const ch = Object.fromEntries(guardCheck(dir).changed.map((c) => [c.file, c]));
  assert.equal(ch['a.md'].source, 'snap');
  assert.equal(ch['b.md'].source, 'HEAD');
  assert.equal(ch['c.md'].kind, '새 파일');
  restore(dir, 'a.md');
  restore(dir, 'b.md');
  assert.equal(read(path.join(root, 'a.md')).replace(/\r/g, ''), 'A2\n');
  assert.equal(read(path.join(root, 'b.md')).replace(/\r/g, ''), 'B\n');
  assert.throws(() => restore(dir, 'c.md'), /되돌릴 원래 내용이 없다/);
});
