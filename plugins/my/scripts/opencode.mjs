import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

export function stripJsonc(text) {
  let out = '';
  let inString = false;
  let escaped = false;
  let lineComment = false;
  let blockComment = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    const n = text[i + 1];
    if (lineComment) {
      if (c === '\n') {
        lineComment = false;
        out += c;
      }
      continue;
    }
    if (blockComment) {
      if (c === '*' && n === '/') {
        blockComment = false;
        i++;
      }
      continue;
    }
    if (inString) {
      out += c;
      if (escaped) escaped = false;
      else if (c === '\\') escaped = true;
      else if (c === '"') inString = false;
      continue;
    }
    if (c === '"') {
      inString = true;
      out += c;
      continue;
    }
    if (c === '/' && n === '/') {
      lineComment = true;
      i++;
      continue;
    }
    if (c === '/' && n === '*') {
      blockComment = true;
      i++;
      continue;
    }
    out += c;
  }
  let clean = '';
  inString = false;
  escaped = false;
  for (let i = 0; i < out.length; i++) {
    const c = out[i];
    if (inString) {
      clean += c;
      if (escaped) escaped = false;
      else if (c === '\\') escaped = true;
      else if (c === '"') inString = false;
      continue;
    }
    if (c === '"') {
      inString = true;
      clean += c;
      continue;
    }
    if (c === ',') {
      let j = i + 1;
      while (j < out.length && /\s/.test(out[j])) j++;
      if (out[j] === '}' || out[j] === ']') continue;
    }
    clean += c;
  }
  return clean;
}

export function normalize(p) {
  if (typeof p !== 'string' || p === '') return p;
  let value = p;
  if (value.startsWith('file://')) {
    try {
      value = fileURLToPath(value);
    } catch {
      return value;
    }
  }
  const resolved = path.resolve(value).replace(/\\/g, '/');
  if (resolved.length > 1 && resolved.endsWith('/') && !/^[A-Za-z]:\/$/.test(resolved)) return resolved.slice(0, -1);
  return resolved;
}

export function pathKey(p, platform = process.platform) {
  const value = normalize(p);
  return platform === 'win32' ? value.toLowerCase() : value;
}

export function configDir({ home = os.homedir(), env = process.env } = {}) {
  const base = env.XDG_CONFIG_HOME ? env.XDG_CONFIG_HOME : path.join(home, '.config');
  return path.join(base, 'opencode');
}

export function findConfig(dir) {
  for (const name of ['opencode.json', 'opencode.jsonc']) {
    const file = path.join(dir, name);
    if (fs.existsSync(file)) return file;
  }
  return path.join(dir, 'opencode.json');
}

export function readConfig(file) {
  if (!fs.existsSync(file)) return { file: normalize(file), text: '', data: {} };
  const text = fs.readFileSync(file, 'utf8');
  const data = text.trim() ? JSON.parse(stripJsonc(text)) : {};
  return { file: normalize(file), text, data };
}

export function skillsPath(root) {
  return normalize(path.join(root, 'plugins', 'my', 'skills'));
}

export function pluginFile(root) {
  return normalize(path.join(root, 'plugins', 'my', 'opencode', 'index.js'));
}

export function pluginDir(root) {
  return normalize(path.join(root, 'plugins', 'my', 'opencode', 'v2'));
}

export function configEntry(mode, root) {
  return pathToFileURL(mode === 'v2' ? pluginDir(root) : pluginFile(root)).href;
}

function stringEntry(entry) {
  if (typeof entry === 'string') return entry;
  if (Array.isArray(entry)) return typeof entry[0] === 'string' ? entry[0] : null;
  if (entry && typeof entry === 'object' && typeof entry.package === 'string') return entry.package;
  return null;
}

export function entryMatches(entry, target, platform = process.platform) {
  const value = stringEntry(entry);
  return value != null && pathKey(value, platform) === pathKey(target, platform);
}

// 이전에 수동으로 둔 로컬 my 라우터와 그 라우터가 읽는 복제본을 확인한다.
export function detectLocalRouter(data, dir, { env = process.env, home = os.homedir() } = {}) {
  const adapter = ['plugin', 'plugins'].map((name) => path.join(dir, name, 'my-keyword-router.js')).find((file) => {
    if (!fs.existsSync(file)) return false;
    const source = fs.readFileSync(file, 'utf8');
    return source.includes('MY_PLUGIN_ROOT') && source.includes('keyword.mjs') && source.includes('chat.message');
  });
  if (!adapter) return null;
  const root = path.resolve(env.MY_PLUGIN_ROOT || path.join(home, '.config', 'opencode', 'vendor', 'my'));
  const plugin = path.join(root, 'plugins', 'my');
  const present = fs.existsSync(path.join(plugin, 'scripts', 'keyword.mjs')) &&
    fs.existsSync(path.join(plugin, 'scripts', 'keywords.json'));
  const skillRoot = skillsPath(root);
  const paths = Array.isArray(data?.skills) ? data.skills : data?.skills?.paths;
  const skills = Array.isArray(paths) && paths.some((value) => pathKey(value) === pathKey(skillRoot)) &&
    fs.existsSync(path.join(skillRoot, 'work-start', 'SKILL.md'));
  const manifest = path.join(plugin, '.claude-plugin', 'plugin.json');
  const version = fs.existsSync(manifest) ? readConfig(manifest).data.version : null;
  return { adapter: normalize(adapter), root: normalize(root), version, present, skills };
}

export function detectMode(data) {
  if (Array.isArray(data?.plugins)) return 'v2';
  if (Array.isArray(data?.skills)) return 'v2';
  return 'v1';
}

export function detectConfig(data, root, platform = process.platform) {
  const mode = detectMode(data);
  const skill = pathKey(skillsPath(root), platform);
  const skills = Array.isArray(data?.skills)
    ? data.skills.some((item) => pathKey(item, platform) === skill)
    : Boolean(data?.skills && Array.isArray(data.skills.paths) && data.skills.paths.some((item) => pathKey(item, platform) === skill));
  const target = configEntry(mode, root);
  const list = mode === 'v2' ? data?.plugins : data?.plugin;
  const plugin = Array.isArray(list) && list.some((item) => entryMatches(item, target, platform));
  return { mode, skills, plugin };
}

export function mergeConfig(data, { root, mode = 'auto', platform = process.platform } = {}) {
  const next = structuredClone(data ?? {});
  const resolved = mode === 'auto' ? detectMode(next) : mode;
  const skill = skillsPath(root);
  if (resolved === 'v2') {
    const existing = Array.isArray(next.skills) ? next.skills : [];
    const legacy = !Array.isArray(next.skills) && next.skills && typeof next.skills === 'object'
      ? [...(Array.isArray(next.skills.paths) ? next.skills.paths : []), ...(Array.isArray(next.skills.urls) ? next.skills.urls : [])]
      : [];
    next.skills = [...existing, ...legacy];
    if (!next.skills.some((item) => pathKey(item, platform) === pathKey(skill, platform))) next.skills.push(skill);
  } else if (Array.isArray(next.skills)) {
    if (!next.skills.some((item) => pathKey(item, platform) === pathKey(skill, platform))) next.skills.push(skill);
  } else {
    const skills = next.skills && typeof next.skills === 'object' ? next.skills : {};
    const paths = Array.isArray(skills.paths) ? skills.paths : [];
    if (!paths.some((item) => pathKey(item, platform) === pathKey(skill, platform))) paths.push(skill);
    next.skills = { ...skills, paths };
  }
  const entry = configEntry(resolved, root);
  const key = resolved === 'v2' ? 'plugins' : 'plugin';
  next[key] = Array.isArray(next[key]) ? next[key] : [];
  if (!next[key].some((item) => entryMatches(item, entry, platform))) next[key].push(entry);
  return { data: next, mode: resolved };
}

export function removeConfig(data, { root, platform = process.platform } = {}) {
  const next = structuredClone(data ?? {});
  const skill = skillsPath(root);
  if (Array.isArray(next.skills)) next.skills = next.skills.filter((item) => pathKey(item, platform) !== pathKey(skill, platform));
  else if (next.skills && Array.isArray(next.skills.paths)) {
    next.skills = { ...next.skills, paths: next.skills.paths.filter((item) => pathKey(item, platform) !== pathKey(skill, platform)) };
  }
  for (const [key, mode] of [['plugin', 'v1'], ['plugins', 'v2']]) {
    if (Array.isArray(next[key])) next[key] = next[key].filter((item) => !entryMatches(item, configEntry(mode, root), platform));
  }
  return next;
}

export function writeConfig(file, data) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const text = JSON.stringify(data, null, 2) + '\n';
  if (fs.existsSync(file)) {
    const stamp = new Date().toISOString().replace(/[:.]/g, '-');
    fs.copyFileSync(file, `${file}.bak-${stamp}`);
  }
  const temp = `${file}.${process.pid}.tmp`;
  fs.writeFileSync(temp, text, 'utf8');
  fs.renameSync(temp, file);
  return text;
}
