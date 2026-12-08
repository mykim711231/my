#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  configDir,
  detectConfig,
  detectLocalRouter,
  findConfig,
  mergeConfig,
  pluginDir,
  pluginFile,
  readConfig,
  removeConfig,
  skillsPath,
  writeConfig,
} from '../plugins/my/scripts/opencode.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HERE, '..');

function usage() {
  return [
    '사용: node tools/install-opencode.mjs [옵션]',
    '',
    '옵션:',
    '  --global            전역 OpenCode 설정에 등록 (기본)',
    '  --project           현재 폴더의 opencode.json(c)에 등록',
    '  --config <파일>     설정 파일 직접 지정',
    '  --mode auto|v1|v2   auto: plugins 배열이 있으면 v2, 아니면 v1',
    '  --root <경로>       설치할 my 체크아웃 (기본: 이 저장소)',
    '  --dry-run           파일을 쓰지 않고 변경 예정만 출력',
    '  --check             등록 상태만 확인 (미등록이면 종료 코드 1)',
    '  --uninstall         이 저장소의 등록 항목을 제거',
    '  --help              이 도움말',
  ].join('\n');
}

function parse(argv) {
  const opts = {
    project: false,
    config: null,
    mode: 'auto',
    root: null,
    dryRun: false,
    check: false,
    uninstall: false,
    help: false,
  };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--global') opts.project = false;
    else if (arg === '--project') opts.project = true;
    else if (arg === '--config') opts.config = argv[++i];
    else if (arg === '--mode') opts.mode = argv[++i];
    else if (arg === '--root') opts.root = argv[++i];
    else if (arg === '--dry-run') opts.dryRun = true;
    else if (arg === '--check') opts.check = true;
    else if (arg === '--uninstall') opts.uninstall = true;
    else if (arg === '--help' || arg === '-h') opts.help = true;
    else throw new Error(`모르는 옵션: ${arg}`);
  }
  if (!['auto', 'v1', 'v2'].includes(opts.mode)) throw new Error('--mode는 auto, v1, v2 중 하나여야 한다');
  if (opts.config === '') throw new Error('--config에 파일 경로가 필요하다');
  if (opts.root === '') throw new Error('--root에 경로가 필요하다');
  return opts;
}

function resolveConfigFile(opts) {
  if (opts.config) return path.resolve(opts.config);
  if (opts.project) return findConfig(process.cwd());
  return findConfig(configDir());
}

function printCheck(config, root) {
  const status = detectConfig(config.data, root);
  const lines = [
    `설정: ${config.file}`,
    `모드: ${status.mode}`,
    `스킬 경로: ${status.skills ? '등록됨' : '미등록'}`,
    `자동 라우팅: ${status.plugin ? '등록됨' : '미등록'}`,
  ];
  console.log(lines.join('\n'));
  return status.skills && status.plugin;
}

function printPlan(config, next, root) {
  const before = detectConfig(config.data, root);
  const after = detectConfig(next, root);
  console.log(`설정: ${config.file}`);
  console.log(`모드: ${after.mode}`);
  console.log(`스킬 경로: ${before.skills ? '이미 등록됨' : '추가'} → ${skillsPath(root)}`);
  const adapter = after.mode === 'v2' ? pluginDir(root) : pluginFile(root);
  console.log(`자동 라우팅: ${before.plugin ? '이미 등록됨' : '추가'} → ${adapter}`);
}

function printNext() {
  console.log('');
  console.log('OpenCode를 완전히 종료했다가 다시 실행하세요.');
  console.log('새 세션에서 "마이 작업 시작"으로 자동 라우팅을 확인할 수 있습니다.');
}

function main() {
  const opts = parse(process.argv.slice(2));
  if (opts.help) {
    console.log(usage());
    return 0;
  }
  const root = path.resolve(opts.root ?? REPO);
  if (!fs.existsSync(path.join(root, 'plugins', 'my', 'scripts', 'keywords.json'))) {
    throw new Error(`my 체크아웃이 아니다: ${root}`);
  }
  const file = resolveConfigFile(opts);
  const config = readConfig(file);
  const globalDir = configDir();
  const globalConfig = !opts.config && opts.project ? readConfig(findConfig(globalDir)) : config;
  const local = detectLocalRouter(globalConfig.data, opts.config ? path.dirname(file) : globalDir);
  if (local && !opts.uninstall) {
    console.log(`기존 로컬 라우터: ${local.adapter}`);
    console.log(`참조 복제본: ${local.root} (버전 ${local.version ?? '미확인'})`);
    console.log(`라우터 파일: ${local.present ? '확인됨' : '누락됨'}, 스킬 경로: ${local.skills ? '등록됨' : '미등록'}`);
    console.log('기존 로컬 라우터가 있어 새 어댑터를 등록하지 않습니다. 실제 호스트 호출은 새 세션에서 확인하세요.');
    return local.present && local.skills ? 0 : 1;
  }
  if (opts.check) return printCheck(config, root) ? 0 : 1;

  const next = opts.uninstall ? removeConfig(config.data, { root }) : mergeConfig(config.data, { root, mode: opts.mode }).data;
  if (opts.uninstall) {
    console.log(`설정: ${config.file}`);
    console.log('이 저장소의 자동 라우팅·스킬 경로 등록을 제거합니다.');
  } else {
    printPlan(config, next, root);
  }
  if (opts.dryRun) return 0;
  if (JSON.stringify(next) === JSON.stringify(config.data)) {
    console.log('설정에 변경이 없습니다.');
    return 0;
  }
  if (path.extname(file) === '.jsonc') {
    console.log('');
    console.log('주의: .jsonc의 주석은 저장 시 보존되지 않습니다. 기존 파일은 백업됩니다.');
  }
  writeConfig(file, next);
  if (!opts.uninstall) printNext();
  return 0;
}

try {
  process.exitCode = main();
} catch (error) {
  console.error(`설치 오류: ${error.message}`);
  process.exitCode = 2;
}
