import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { loadTable, route, respond, stance, MARKER } from '../plugins/my/scripts/keyword.mjs';

const T = loadTable();
const SCRIPT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'plugins', 'my', 'scripts', 'keyword.mjs');
const PLUGIN = path.resolve(path.dirname(SCRIPT), '..');

test('키워드에 등록한 스킬의 본문이 존재한다', () => {
  for (const { form, skill } of T.commands) {
    const target = path.join('skills', skill, 'SKILL.md');
    assert.ok(fs.statSync(path.join(PLUGIN, target), { throwIfNoEntry: false })?.isFile(),
      `${form}: ${target}`);
  }
});

test('훅에 등록한 Node 스크립트가 존재한다', () => {
  const config = JSON.parse(fs.readFileSync(path.join(PLUGIN, 'hooks', 'hooks.json'), 'utf8'));
  for (const [event, groups] of Object.entries(config.hooks)) {
    for (const { hooks } of groups) {
      for (const { type, command } of hooks) {
        if (type !== 'command' || !/^node\s/.test(command)) continue;
        const script = command.match(/^node\s+"\$\{CLAUDE_PLUGIN_ROOT\}\/([^"]+)"/);
        assert.ok(script, `${event}: 스크립트 경로를 읽을 수 없음 (${command})`);
        assert.ok(fs.statSync(path.join(PLUGIN, script[1]), { throwIfNoEntry: false })?.isFile(),
          `${event}: ${script[1]}`);
      }
    }
  }
});
const skillOf = (s) => {
  const r = route(s, T);
  return r && (r.kind === 'match' ? r.cmd.skill : 'usage');
};

test('일반 대화와 비슷한 말에는 반응하지 않는다', () => {
  for (const s of ['마이그레이션 해줘', '마이크 설정', '마이 친구', '안녕 마이 작업 시작', '마이작업 시작', '']) {
    assert.equal(route(s, T), null, s);
  }
});

test('등록 양식은 해당 스킬로', () => {
  assert.equal(skillOf('마이 작업 이어서'), null);
  assert.equal(skillOf('마이 작업 시작'), 'work-start');
  assert.equal(skillOf('  마이 작업 시작 오늘은 로그인 버그'), 'work-start');
  assert.equal(skillOf('마이 소스 학습'), 'learn-source');
  assert.equal(skillOf('마이 소스 학습 ./src'), 'learn-source');
  assert.equal(route('마이 기존 소스 학습 ./src', T), null);
  assert.equal(route('기존_소스_학습 ./src', T), null);
  assert.equal(skillOf('마이 플러그인 현황'), 'plugin-status');
  for (const command of ['마이 학습 목록', '마이 학습 통합 주제', '마이 학습 점검']) {
    assert.ok(!skillOf(command));
  }
  assert.notEqual(route('마이 플러그인 평가', T)?.kind, 'match');
});

test('고정 단어는 공백이나 끝에서 끊긴다: 현황판은 현황이 아니다(일반 대화)', () => {
  assert.equal(skillOf('마이 플러그인 현황판'), null);
  assert.equal(skillOf('마이 작업 시작합니다'), null);
});

test('학습 별칭은 첫 단어에서만 스킬과 대상을 연결하며 대상 누락 시 사용법을 표시한다', () => {
  const cases = [
    ['수업학습', '강의 자료.pdf', 'learn-class', '자료'],
    ['논문학습', '논문.pdf', 'learn-paper', '논문'],
    ['소스학습', './src', 'learn-source', '경로'],
    ['깃허브학습', 'https://github.com/owner/repo', 'learn-github', 'URL'],
    ['적대학습', '이 설계안의 전제와 반례', 'learn-adversarial', '대상'],
  ];
  for (const [alias, target, skill, param] of cases) {
    const { cmd, args } = route(`${alias} ${target}`, T);
    assert.equal(cmd.skill, skill);
    assert.deepEqual(args, { [param]: target });
    const usage = respond({ prompt: alias }, T).hookSpecificOutput.additionalContext;
    assert.ok(usage.includes(`\`${alias} {${param}}\``));
    assert.equal(route(`오늘은 ${alias} ${target}`, T), null);
    assert.equal(route(`"${alias}" ${target}`, T), null);
    assert.equal(route(`${alias}용 ${target}`, T), null);
  }
});

test('인자 없는 별칭은 앞뒤 공백을 제외한 메시지 전체가 일치할 때만 연결한다', () => {
  const cases = [
    ['작업_시작', 'work-start'],
    ['작업_종료', 'work-end'],
    ['작업_현황', 'work-status'],
    ['플러그인_현황', 'plugin-status'],
    ['플러그인_개선', 'plugin-apply'],
    ['플러그인_설정', 'plugin-config'],
  ];
  for (const [alias, skill] of cases) {
    assert.equal(skillOf(`  ${alias}  `), skill);
    for (const input of [`${alias}.md`, `${alias} 사용법`, `${alias}\n다른 요청`, `오늘은 ${alias}`, `"${alias}"`]) {
      assert.equal(route(input, T), null, input);
    }
  }
});

test('모든 키워드에 밑줄 별칭을 등록하고 필요한 인자를 전달한다', () => {
  const cases = [
    ['수업_학습', '강의 자료.pdf', 'learn-class', { 자료: '강의 자료.pdf' }],
    ['논문_학습', '논문.pdf', 'learn-paper', { 논문: '논문.pdf' }],
    ['소스_학습', './src', 'learn-source', { 경로: './src' }],
    ['깃허브_학습', 'https://github.com/owner/repo', 'learn-github', { URL: 'https://github.com/owner/repo' }],
    ['적대적_학습', '검토할 설계안', 'learn-adversarial', { 대상: '검토할 설계안' }],
    ['프로젝트_생성', 'todo', 'project-create', { name: 'todo' }],
    ['프로젝트_정의', 'todo', 'project-define', { name: 'todo' }],
    ['프로젝트_구현', 'todo', 'project-build', { name: 'todo' }],
    ['프로젝트_검증', 'todo', 'project-verify', { name: 'todo' }],
    ['프로젝트_배포', 'todo', 'project-deploy', { name: 'todo' }],
    ['설정_동기화', 'claude->codex', 'sync', { 원본: 'claude', 대상: 'codex' }],
    ['플러그인_문제', '첫째 줄\n둘째 줄', 'plugin-issue', { 내용: '첫째 줄\n둘째 줄' }],
  ];
  for (const [alias, target, skill, expected] of cases) {
    const { cmd, args } = route(`${alias} ${target}`, T);
    assert.equal(cmd.skill, skill);
    assert.deepEqual(args, expected);
    assert.equal(skillOf(alias), 'usage');
  }
  const underscored = T.aliases.filter(({ first }) => first.includes('_'));
  assert.equal(underscored.length, T.commands.length);
  assert.deepEqual(underscored.map(({ skill }) => skill), T.commands.map(({ skill }) => skill));
});

test('양식에 없는 말이 붙으면 일반 대화로 둔다', () => {
  for (const s of ['마이 작업 종료, 이어서는 새창에서', '마이 작업 종료?', '마이 플러그인 현황판 만들자', '마이 학습 정리해줘']) {
    assert.equal(route(s, T), null, s);
  }
});

test('키워드 무시: 맨 앞에 \\, 따옴표, 백틱을 붙이면 반응하지 않는다', () => {
  for (const s of ['\\마이 작업 종료', '"마이 작업 종료"는 뭐야', "'마이 작업 종료'", '`마이 작업 종료` 설명해줘', '참고로 마이 작업 종료']) {
    assert.equal(route(s, T), null, s);
  }
});

test('양식 앞부분에서 끝나면 그 양식들만 사용법으로', () => {
  let r = route('마이 작업', T);
  assert.equal(r.kind, 'usage');
  assert.equal(r.forms.length, 3);
  r = route('마이 프로젝트 todo', T);
  assert.equal(r.kind, 'usage');
  assert.ok(r.forms.every((c) => c.form.startsWith('프로젝트 {name}')));
  r = route('마이 플러그인 문제', T);
  assert.deepEqual(r.forms.map((c) => c.skill), ['plugin-issue']);
});

test('인자를 꺼낸다', () => {
  let r = route('마이 플러그인 문제 키워드가 두 번 들어감', T);
  assert.equal(r.cmd.skill, 'plugin-issue');
  assert.deepEqual(r.args, { 내용: '키워드가 두 번 들어감' });
  r = route('마이 프로젝트 blog 구현', T);
  assert.equal(r.cmd.skill, 'project-build');
  assert.deepEqual(r.args, { name: 'blog' });
  r = route('마이 설정 동기화 claude->codex', T);
  assert.equal(r.cmd.skill, 'sync');
  assert.deepEqual(r.args, { 원본: 'claude', 대상: 'codex' });
});

test('필수 인자 누락은 사용법만', () => {
  for (const s of ['마이 플러그인 문제', '마이 적대적 학습', '마이 프로젝트 생성', '마이 설정 동기화', '마이 플러그인']) {
    assert.equal(skillOf(s), 'usage', s);
  }
});

test('Claude Code·Codex·Gemini CLI 출력: hook_event_name을 그대로 돌려준다', () => {
  const out = respond({ hook_event_name: 'BeforeAgent', prompt: '마이 플러그인 현황' }, T);
  assert.equal(out.hookSpecificOutput.hookEventName, 'BeforeAgent');
  assert.ok(out.hookSpecificOutput.additionalContext.startsWith(MARKER));
  assert.match(out.hookSpecificOutput.additionalContext, /plugin-status/);
});

test('구현 안 된 스킬은 미구현으로 알린다', () => {
  const out = respond({ hook_event_name: 'UserPromptSubmit', prompt: '마이 작업 시작' }, T, path.resolve('/no/such/root'));
  assert.match(out.hookSpecificOutput.additionalContext, /아직 구현되지 않았다/);
});

test('Antigravity CLI: invocationNum 0일 때만 injectSteps', () => {
  const out = respond({ lastUserInput: '마이 플러그인 현황', invocationNum: 0 }, T);
  assert.match(out.injectSteps[0].systemMessage.systemMessage, /plugin-status/);
  assert.equal(respond({ lastUserInput: '마이 플러그인 현황', invocationNum: 1 }, T), null);
  assert.equal(respond({ lastUserInput: '', invocationNum: 0 }, T), null);
});

test('태도 규칙: 도구별 형식', () => {
  assert.equal(stance({ hook_event_name: 'SessionStart' }).hookSpecificOutput.hookEventName, 'SessionStart');
  const rules = fs.readFileSync(path.join(PLUGIN, 'rules', 'AGENTS.md'), 'utf8');
  assert.equal(stance({}).hookSpecificOutput.additionalContext, rules);
  assert.equal(stance({}, 'agy').injectSteps[0].systemMessage.systemMessage, rules);
});

test('스크립트 실행: 반응 없으면 출력 없음, 깨진 입력에도 0으로 끝남', () => {
  const run = (input, args = []) => execFileSync('node', [SCRIPT, ...args], { input, encoding: 'utf8' });
  assert.equal(run(JSON.stringify({ prompt: '안녕' })), '');
  assert.equal(run('{ broken'), '');
  const out = JSON.parse(run(JSON.stringify({ hook_event_name: 'UserPromptSubmit', prompt: '마이 플러그인 현황' })));
  assert.match(out.hookSpecificOutput.additionalContext, /plugin-status/);
});

test('Antigravity에 등록된 PreInvocation 훅이 첫 호출에서만 스킬을 안내한다', () => {
  const config = JSON.parse(fs.readFileSync(path.join(PLUGIN, 'hooks.json'), 'utf8'));
  const hook = config['my-keyword'];
  assert.equal(hook.enabled, true);
  const [{ command, type }] = hook.PreInvocation;
  assert.equal(type, 'command');
  const [node, ...args] = command.split(' ');
  assert.equal(node, 'node');
  const run = (lastUserInput, invocationNum = 0) => JSON.parse(execFileSync(process.execPath, args, {
    cwd: PLUGIN,
    encoding: 'utf8',
    input: JSON.stringify({ hookEventName: 'PreInvocation', lastUserInput, invocationNum }),
  }));
  assert.match(run('마이 작업 시작').injectSteps[0].systemMessage.systemMessage, /work-start/);
  assert.deepEqual(run('마이 작업 시작', 1), {});
  assert.deepEqual(run('일반 대화'), {});
});
