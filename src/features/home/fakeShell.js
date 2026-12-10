const tree = {
  type: 'dir',
  children: {
    'welcome.txt': {
      type: 'file',
      body: '반가워요. 여기는 연습용 터미널이에요.\n문제를 열면 이것과 똑같이 생긴 진짜 셸이 준비돼요.',
    },
    '.hidden': {
      type: 'file',
      body: '숨은 파일까지 찾았네요. ls -a 를 이미 알고 있었군요.',
    },
    notes: {
      type: 'dir',
      children: {
        'todo.md': { type: 'file', body: '- [x] ls 로 목록 보기\n- [ ] cd 로 폴더 옮기기\n- [ ] cat 으로 파일 읽기' },
      },
    },
  },
};

const HOME = ['home', 'guest'];

function resolve(cwd, target = '') {
  if (!target || target === '~') return [];
  const parts = target.startsWith('/') ? [] : [...cwd];
  for (const piece of target.replace(/^~\/?/, '').split('/')) {
    if (!piece || piece === '.') continue;
    if (piece === '..') parts.pop();
    else parts.push(piece);
  }
  return parts;
}

function nodeAt(parts) {
  let node = tree;
  for (const part of parts) {
    if (node.type !== 'dir' || !node.children[part]) return null;
    node = node.children[part];
  }
  return node;
}

export function promptFor(cwd) {
  return `guest@quest:${cwd.length ? `~/${cwd.join('/')}` : '~'}$`;
}

export function run(input, cwd) {
  const [cmd, ...args] = input.trim().split(/\s+/);
  const flags = args.filter((a) => a.startsWith('-')).join('');
  const operands = args.filter((a) => !a.startsWith('-'));

  switch (cmd) {
    case undefined:
    case '':
      return { lines: [] };
    case 'help':
      return {
        lines: [
          {
            kind: 'output',
            text: '쓸 수 있는 명령어: ls [-a] [-l]  cd  pwd  cat  echo  whoami  date  clear\n문제 페이지의 셸에서는 진짜 리눅스 명령어를 전부 쓸 수 있어요.',
          },
        ],
      };
    case 'pwd':
      return { lines: [{ kind: 'output', text: `/${[...HOME, ...cwd].join('/')}` }] };
    case 'whoami':
      return { lines: [{ kind: 'output', text: 'guest' }] };
    case 'date':
      return { lines: [{ kind: 'output', text: new Date().toString() }] };
    case 'echo':
      return { lines: [{ kind: 'output', text: operands.join(' ').replace(/^["']|["']$/g, '') }] };
    case 'clear':
      return { clear: true };
    case 'ls': {
      const target = resolve(cwd, operands[0]);
      const node = nodeAt(target);
      if (!node) return { lines: [{ kind: 'error', text: `ls: cannot access '${operands[0]}': No such file or directory` }] };
      if (node.type === 'file') return { lines: [{ kind: 'output', text: operands[0] }] };
      const names = Object.keys(node.children).filter((n) => flags.includes('a') || !n.startsWith('.'));
      if (flags.includes('l')) {
        const rows = names.map((n) => {
          const child = node.children[n];
          const isDir = child.type === 'dir';
          const size = isDir ? 4096 : new TextEncoder().encode(child.body).length;
          return `${isDir ? 'drwxr-xr-x' : '-rw-r--r--'} 1 guest guest ${String(size).padStart(5)} Dec 10 09:00 ${n}`;
        });
        return { lines: [{ kind: 'output', text: [`total ${rows.length * 4}`, ...rows].join('\n') }] };
      }
      return { lines: [{ kind: 'output', text: names.join('  ') }] };
    }
    case 'cd': {
      const target = resolve(cwd, operands[0]);
      const node = nodeAt(target);
      if (!node) return { lines: [{ kind: 'error', text: `cd: ${operands[0]}: No such file or directory` }] };
      if (node.type !== 'dir') return { lines: [{ kind: 'error', text: `cd: ${operands[0]}: Not a directory` }] };
      return { cwd: target, lines: [] };
    }
    case 'cat': {
      if (!operands.length) return { lines: [{ kind: 'system', text: '# cat 뒤에 읽을 파일 이름을 적어 주세요. 예) cat welcome.txt' }] };
      const node = nodeAt(resolve(cwd, operands[0]));
      if (!node) return { lines: [{ kind: 'error', text: `cat: ${operands[0]}: No such file or directory` }] };
      if (node.type === 'dir') return { lines: [{ kind: 'error', text: `cat: ${operands[0]}: Is a directory` }] };
      return { lines: [{ kind: 'output', text: node.body }] };
    }
    case 'sudo':
      return { lines: [{ kind: 'error', text: 'guest is not in the sudoers file.  This incident will be reported.' }] };
    default:
      return {
        lines: [
          { kind: 'error', text: `${cmd}: command not found` },
          { kind: 'system', text: '# 여기서는 몇 가지 명령어만 돼요. help 를 입력해 보세요.' },
        ],
      };
  }
}
