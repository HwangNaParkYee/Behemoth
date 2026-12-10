// 터미널에 친 명령어를 서버에 보내기 전에 걸러 내고, 받은 결과를 화면에 그릴 줄로 다듬는다.
// 서버는 명령어마다 TTY 없는 새 bash에서 10초 동안만 실행한다(backend-api 3.2 runProblem).

const ESC = String.fromCharCode(27);
const ANSI = new RegExp(`${ESC}\\[[0-9;?]*[ -/]*[@-~]`, 'g');
const MAX_LINES = 400;
const MAX_CHARS = 60_000;

const EDITORS = new Set(['vi', 'vim', 'nvim', 'view', 'vimdiff', 'nano', 'pico', 'emacs', 'joe', 'mcedit']);
const PAGERS = new Set(['less', 'more', 'most']);
const MANUALS = new Set(['man', 'info']);
const SCREENS = new Set(['top', 'htop', 'btop', 'atop', 'iotop', 'iftop', 'nmtui', 'mc', 'tmux', 'screen']);
const REMOTE = new Set(['ssh', 'telnet', 'ftp', 'sftp']);
const SHELLS = new Set(['bash', 'sh', 'zsh', 'dash', 'fish', 'ksh']);
const REPLS = new Map(Object.entries({
  python: "python -c '...'",
  python2: "python2 -c '...'",
  python3: "python3 -c '...'",
  ipython: "python3 -c '...'",
  node: "node -e '...'",
  irb: "ruby -e '...'",
  sqlite3: "sqlite3 파일.db 'SELECT ...'",
  mysql: "mysql -e '...'",
  psql: "psql -c '...'",
  bc: "echo '1+2' | bc",
}));
const WRAPPERS = new Set(['sudo', 'exec', 'time', 'nohup', 'command', 'builtin']);

// 보기만 하고 아무것도 바꾸지 않는 명령어. 답안 스크립트를 모을 때 뺀다.
const READ_ONLY = new Set([
  'ls', 'll', 'la', 'l', 'dir', 'tree', 'pwd', 'cat', 'tac', 'head', 'tail', 'less', 'more', 'clear', 'reset', 'whoami', 'history',
  'id', 'groups', 'date', 'cal', 'uptime', 'which', 'whereis', 'type', 'file', 'stat', 'wc', 'du', 'df', 'free', 'ps', 'pstree',
  'env', 'printenv', 'hostname', 'uname', 'echo', 'printf', 'grep', 'egrep', 'fgrep', 'rg', 'sort', 'uniq', 'cut', 'column',
  'nl', 'diff', 'cmp', 'md5sum', 'sha1sum', 'sha256sum', 'man', 'help', 'lsblk', 'lscpu', 'lsof', 'last', 'w', 'who', 'realpath',
  'readlink', 'basename', 'dirname', 'test', '[', 'true', 'false', 'sleep', 'awk', 'sed', 'find', 'locate', 'jq', 'xxd', 'od',
  'hexdump', 'strings', 'getent', 'ss', 'netstat', 'ip',
]);

const DEVNULL = /\d*>&\d+|&?\d*>>?\s*\/dev\/null/g;

function segments(command) {
  return command
    .replace(DEVNULL, ' ')
    .split(/\|\||&&|[|;&\n]/)
    .map((s) => s.trim().replace(/^[({]\s*/, ''))
    .filter(Boolean);
}

function programOf(segment) {
  const words = segment.split(/\s+/).filter(Boolean);
  let i = 0;
  while (i < words.length && (/^[A-Za-z_][A-Za-z0-9_]*=/.test(words[i]) || WRAPPERS.has(words[i]))) i += 1;
  const word = words[i];
  if (!word) return { name: '', args: [] };
  return { name: word.replace(/^\\/, '').replace(/^.*\//, ''), args: words.slice(i + 1) };
}

export function isClear(command) {
  return /^\s*(clear|reset)\s*$/.test(command);
}

export function isHistory(command) {
  return /^\s*history\s*$/.test(command);
}

export function isExit(command) {
  return /^\s*(exit|logout)(\s+\d+)?\s*$/.test(command);
}

// 화면을 통째로 쓰거나 입력을 기다리는 프로그램은 보내지 않고 한 줄로 이유를 알려 준다.
export function blockedMessage(command) {
  for (const segment of segments(command)) {
    const { name, args } = programOf(segment);
    if (!name) continue;
    if (EDITORS.has(name)) return `# ${name} 같은 편집기는 여기서 열 수 없어요. 읽을 땐 cat·head·sed -n을, 고칠 땐 sed -i나 echo ... > 파일을 써 보세요.`;
    if (PAGERS.has(name)) return `# ${name} 같은 페이저는 여기서 못 써요. cat, head -n 20, sed -n '1,40p'로 나눠서 보세요.`;
    if (MANUALS.has(name)) return `# 설명서 화면은 열 수 없어요. ${args[0] ?? '명령어'} --help로 옵션을 볼 수 있어요.`;
    if (name === 'watch') return '# watch는 끝나지 않아서 못 써요. 명령어를 한 번씩 직접 실행해 보세요.';
    if (SCREENS.has(name)) return `# ${name}처럼 화면을 계속 새로 그리는 프로그램은 못 써요. ps aux처럼 한 번에 끝나는 명령어를 써 보세요.`;
    if (REMOTE.has(name)) return `# ${name} 같은 원격 접속은 할 수 없어요. 이 환경 안에서만 실행돼요.`;
    if (name === 'tail' && args.some((a) => /^-[a-zA-Z]*[fF]|^--follow/.test(a))) return '# tail -f는 끝나지 않아서 못 써요. tail -n 20처럼 마지막 몇 줄만 보세요.';
    const bare = args.length === 0 || (args.length === 1 && ['-i', '-l', '--login', '--interactive'].includes(args[0]));
    if (bare && SHELLS.has(name)) return '# 여기서 셸을 하나 더 열 수는 없어요. 명령어를 바로 입력하면 돼요.';
    if (bare && REPLS.has(name)) return `# ${name} 대화형 화면은 열 수 없어요. ${REPLS.get(name)}처럼 한 줄로 실행해 보세요.`;
  }
  return null;
}

export function isInspection(command) {
  if (/>/.test(command.replace(DEVNULL, ' '))) return false;
  return segments(command).every((segment) => {
    const { name, args } = programOf(segment);
    if (!name) return true;
    if (!READ_ONLY.has(name)) return false;
    if ((name === 'sed' || name === 'awk') && args.some((a) => /^-[a-zA-Z]*i|^--in-place/.test(a))) return false;
    if (name === 'find' && args.some((a) => /^-(delete|exec|execdir|ok|okdir|fprint)/.test(a))) return false;
    return true;
  });
}

// 종료 코드가 0이었고 무언가를 바꾸는 명령어만 순서대로 모은다. cd도 넣어야 스크립트에서 같은 위치로 간다.
// 다만 맨 끝에 남은 cd는 결과에 영향이 없으니 뺀다.
export function scriptFromRuns(runs) {
  const commands = runs.filter((run) => run.exitCode === 0 && !isInspection(run.command)).map((run) => run.command.trim());
  while (commands.length && /^cd(\s|$)/.test(commands[commands.length - 1])) commands.pop();
  return commands.join('\n');
}

function clean(text) {
  return text
    .replace(ANSI, '')
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((line) => (line.includes('\r') ? (line.split('\r').filter(Boolean).pop() ?? '') : line))
    .join('\n');
}

function limit(text, kind) {
  const lines = text.split('\n');
  if (lines.length <= MAX_LINES && text.length <= MAX_CHARS) return [{ kind, text }];
  const kept = lines.slice(0, MAX_LINES).join('\n').slice(0, MAX_CHARS);
  const note =
    lines.length > MAX_LINES
      ? `# 출력이 ${lines.length.toLocaleString()}줄이라 앞의 ${MAX_LINES}줄만 보여 줘요. head, tail, grep으로 범위를 줄여 보세요.`
      : '# 출력이 너무 길어서 앞부분만 보여 줘요. head, tail, grep으로 범위를 줄여 보세요.';
  return [
    { kind, text: kept },
    { kind: 'system', text: note },
  ];
}

export function resultLines({ output, errorOutput, exitCode }) {
  const lines = [];
  const stdout = clean(output).replace(/\n$/, '');
  // 명령어 앞에 cd 줄을 붙여 보내므로 bash가 "line 2:"라고 적는다. 사람이 친 그대로처럼 보이게 지운다.
  let stderr = clean(errorOutput)
    .replace(/^bash: line \d+: /gm, 'bash: ')
    .replace(/\n$/, '');
  if (exitCode === 124) stderr = stderr.replace(/\n?실행 시간이 초과되었습니다\.?$/, '');
  if (stdout) lines.push(...limit(stdout, 'output'));
  if (stderr) lines.push(...limit(stderr, 'error'));
  if (exitCode === 124) {
    lines.push({ kind: 'system', text: '# 10초 안에 끝나지 않아서 멈췄어요. 계속 도는 명령어나 입력을 기다리는 명령어는 쓸 수 없어요.' });
  } else if (!stdout && !stderr && exitCode !== 0) {
    lines.push({ kind: 'system', text: `# 출력 없이 끝났어요 (종료 코드 ${exitCode})` });
  }
  return lines;
}

export function historyLines(runs) {
  if (!runs.length) return [{ kind: 'system', text: '# 아직 실행한 명령어가 없어요.' }];
  return [{ kind: 'output', text: runs.map((run, i) => `${String(i + 1).padStart(5)}  ${run.command}`).join('\n') }];
}
