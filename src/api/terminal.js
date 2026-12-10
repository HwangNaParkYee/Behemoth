// runProblem은 매번 새 셸에서 실행되므로 작업 디렉터리를 클라이언트가 기억했다가 명령 앞에 붙인다.
const CWD_MARK = '__CQ_CWD__';
const INIT_MARK = '__CQ_INIT__';

export const INIT_PROBE = `printf '${INIT_MARK}%s|%s|%s' "$(whoami)" "$HOME" "$PWD"`;

function quote(value) {
  return `'${value.replace(/'/g, `'\\''`)}'`;
}

export function wrapCommand(command, cwd) {
  const lines = [];
  if (cwd) lines.push(`cd -- ${quote(cwd)} 2>/dev/null`);
  lines.push(command);
  lines.push(`__cq=$?; printf '\\n${CWD_MARK}%s' "$PWD"; exit $__cq`);
  return lines.join('\n');
}

export function parseRun(result) {
  const output = result?.output ?? '';
  const index = output.lastIndexOf(`\n${CWD_MARK}`);
  if (index === -1) return { output, errorOutput: result?.errorOutput ?? '', exitCode: result?.exitCode ?? 0, cwd: null };
  return {
    output: output.slice(0, index),
    errorOutput: result?.errorOutput ?? '',
    exitCode: result?.exitCode ?? 0,
    cwd: output.slice(index + CWD_MARK.length + 1).trim() || null,
  };
}

export function parseInit(result) {
  const output = result?.output ?? '';
  const index = output.indexOf(INIT_MARK);
  if (index === -1) return null;
  const [user, home, cwd] = output.slice(index + INIT_MARK.length).trim().split('|');
  return { user: user || 'quest', home: home || null, cwd: cwd || null };
}

export function displayPath(cwd, home) {
  if (!cwd) return '~';
  if (home && (cwd === home || cwd.startsWith(`${home}/`))) return `~${cwd.slice(home.length)}`;
  return cwd;
}
