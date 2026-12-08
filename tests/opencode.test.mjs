import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import {
  detectConfig,
  mergeConfig,
  normalize,
  pluginDir,
  pluginFile,
  removeConfig,
  skillsPath,
  stripJsonc,
} from '../plugins/my/scripts/opencode.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..');
const require = createRequire(import.meta.url);
const v1 = require('../plugins/my/opencode/index.js');
const v2 = require('../plugins/my/opencode/v2/index.js');

test('stripJsonc: 주석과 끝 쉼표를 지우고 문자열은 보존한다', () => {
  const text = `{
    // line
    "a": "http://x//y",
    /* block */
    "b": [1, 2,],
  }`;
  assert.deepEqual(JSON.parse(stripJsonc(text)), { a: 'http://x//y', b: [1, 2] });
});

test('mergeConfig: v1은 skills.paths와 plugin 파일을 넣고 멱등하다', () => {
  const once = mergeConfig({ $schema: 'x', theme: 'dark' }, { root: ROOT, mode: 'v1' });
  assert.equal(once.mode, 'v1');
  assert.equal(once.data.$schema, 'x');
  assert.equal(once.data.theme, 'dark');
  assert.deepEqual(once.data.skills.paths, [skillsPath(ROOT)]);
  assert.deepEqual(once.data.plugin, [pluginFile(ROOT).replace(/\\/g, '/').replace(/^/, 'file:///')]);
  const twice = mergeConfig(once.data, { root: ROOT, mode: 'v1' });
  assert.deepEqual(twice.data, once.data);
});

test('mergeConfig: v2는 skills 배열과 plugins 디렉터리를 넣는다', () => {
  const result = mergeConfig({ skills: ['/old'] }, { root: ROOT, mode: 'v2' });
  assert.equal(result.mode, 'v2');
  assert.equal(result.data.skills[0], '/old');
  assert.ok(result.data.skills.includes(skillsPath(ROOT)));
  assert.ok(result.data.plugins.some((item) => item.includes('/opencode/v2')));
});

test('mergeConfig: skills 배열만 있어도 auto는 v2로 판단한다', () => {
  const result = mergeConfig({ skills: [] }, { root: ROOT });
  assert.equal(result.mode, 'v2');
  assert.ok(Array.isArray(result.data.skills));
  assert.ok(result.data.skills.includes(skillsPath(ROOT)));
  assert.ok(result.data.plugins.some((item) => item.includes('/opencode/v2')));
});

test('detectConfig: v1/v2 등록 상태를 구분한다', () => {
  const v1data = mergeConfig({}, { root: ROOT, mode: 'v1' }).data;
  assert.deepEqual(detectConfig(v1data, ROOT), { mode: 'v1', skills: true, plugin: true });
  const v2data = mergeConfig({}, { root: ROOT, mode: 'v2' }).data;
  assert.deepEqual(detectConfig(v2data, ROOT), { mode: 'v2', skills: true, plugin: true });
  assert.deepEqual(detectConfig({}, ROOT), { mode: 'v1', skills: false, plugin: false });
});

test('removeConfig: 등록한 항목만 제거한다', () => {
  const data = mergeConfig({ skills: { paths: ['/keep'] }, plugin: ['/other'], theme: 'dark' }, { root: ROOT, mode: 'v1' }).data;
  const next = removeConfig(data, { root: ROOT });
  assert.deepEqual(next.skills.paths, ['/keep']);
  assert.deepEqual(next.plugin, ['/other']);
  assert.equal(next.theme, 'dark');
});

test('plugin v1: 마이 키워드를 스킬 지시로 바꾼다', async () => {
  const hooks = await v1();
  const output = { message: { id: 'm1', sessionID: 's1' }, parts: [{ type: 'text', text: '마이 작업 시작' }] };
  await hooks['chat.message']({}, output);
  assert.equal(output.parts.length, 2);
  assert.match(output.parts[1].text, /work-start/);
  assert.equal(output.parts[1].synthetic, true);
});

test('plugin v1: 일반 문장과 합성 메시지는 건드리지 않는다', async () => {
  const hooks = await v1();
  const normal = { message: { id: 'm1', sessionID: 's1' }, parts: [{ type: 'text', text: '안녕' }] };
  await hooks['chat.message']({}, normal);
  assert.equal(normal.parts.length, 1);
  const synthetic = { message: { id: 'm1', sessionID: 's1' }, parts: [{ type: 'text', synthetic: true, text: '마이 작업 시작' }] };
  await hooks['chat.message']({}, synthetic);
  assert.equal(synthetic.parts.length, 1);
});

test('plugin v2: prompt 훅에서 skills에 스킬을 넣는다', async () => {
  const captured = {};
  const ctx = { session: { hook: async (name, callback) => { captured[name] = callback; return { dispose() {} }; } } };
  await v2.setup(ctx);
  assert.equal(v2.id, 'my.keyword-router');
  const event = { prompt: { text: '마이 작업 시작', skills: [] } };
  captured.prompt(event);
  assert.deepEqual(event.prompt.skills, [{ id: 'work-start' }]);
  const usage = { prompt: { text: '마이 작업', skills: [] } };
  captured.prompt(usage);
  assert.match(usage.prompt.text, /작업 시작/);
});

test('plugin v2: session 훅이 없는 컨텍스트에서는 아무 일도 하지 않는다', async () => {
  await v2.setup({});
  await v2.setup({ session: {} });
});

test('install-opencode: dry-run은 파일을 만들지 않고, 설치 후 check가 통과한다', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'my-oc-'));
  const config = path.join(dir, 'opencode.json');
  const installer = path.join(ROOT, 'tools', 'install-opencode.mjs');
  const dry = execFileSync(process.execPath, [installer, '--config', config, '--root', ROOT, '--dry-run'], { encoding: 'utf8' });
  assert.match(dry, /자동 라우팅/);
  assert.ok(!fs.existsSync(config));
  execFileSync(process.execPath, [installer, '--config', config, '--root', ROOT], { encoding: 'utf8' });
  const data = JSON.parse(fs.readFileSync(config, 'utf8'));
  assert.ok(Array.isArray(data.plugin));
  assert.ok(data.plugin.some((item) => normalize(item).endsWith('/plugins/my/opencode/index.js')));
  const check = execFileSync(process.execPath, [installer, '--config', config, '--root', ROOT, '--check'], { encoding: 'utf8' });
  assert.match(check, /등록됨/);
});

test('install-opencode: 기존 로컬 라우터를 감지하면 설정을 다시 쓰지 않는다', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'my-oc-existing-'));
  const config = path.join(dir, 'opencode.json');
  const local = path.join(dir, 'plugin');
  fs.mkdirSync(local);
  fs.writeFileSync(path.join(local, 'my-keyword-router.js'), '// MY_PLUGIN_ROOT keyword.mjs chat.message');
  const data = JSON.stringify({ skills: { paths: [path.join(ROOT, 'plugins', 'my', 'skills')] } });
  fs.writeFileSync(config, data);
  const args = [path.join(ROOT, 'tools', 'install-opencode.mjs'), '--config', config, '--root', ROOT];
  const opts = { encoding: 'utf8', env: { ...process.env, MY_PLUGIN_ROOT: ROOT } };
  assert.match(execFileSync(process.execPath, [...args, '--check'], opts), /기존 로컬 라우터/);
  assert.match(execFileSync(process.execPath, args, opts), /중복|등록하지 않습니다/);
  assert.equal(fs.readFileSync(config, 'utf8'), data);
  assert.deepEqual(fs.readdirSync(dir).sort(), ['opencode.json', 'plugin']);
});
