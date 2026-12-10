import { useState } from 'react';
import TerminalView from '../../components/ui/TerminalView';
import { cx } from '../../lib/cx';
import { promptFor, run } from './fakeShell';

let lineId = 0;
const line = (kind, text, prompt) => ({ id: ++lineId, kind, text, prompt });

const INITIAL = [
  line('system', '# 브라우저 안에서 흉내만 내는 연습장이에요. help 를 입력해 보세요.'),
  line('input', 'cat welcome.txt', promptFor([])),
  line('output', run('cat welcome.txt', []).lines[0].text),
];

export default function Playground({ className }) {
  const [cwd, setCwd] = useState([]);
  const [lines, setLines] = useState(INITIAL);

  const onSubmit = (command) => {
    const prompt = promptFor(cwd);
    const result = run(command, cwd);
    if (result.clear) {
      setLines([]);
      return;
    }
    if (result.cwd) setCwd(result.cwd);
    setLines((prev) => [...prev, line('input', command, prompt), ...result.lines.map((l) => line(l.kind, l.text))].slice(-200));
  };

  return (
    <div className={cx('relative', className)}>
      <pre aria-hidden className="absolute -top-[36px] right-10 select-none font-mono text-[15px] leading-[1.15] text-ink">
        {'(\\_/)\n( ._.)'}
      </pre>
      <TerminalView
        className="relative h-[340px]"
        lines={lines}
        prompt={promptFor(cwd)}
        onSubmit={onSubmit}
        onClear={() => setLines([])}
        placeholder="ls -a"
        header={
          <>
            <span className="text-white/70">연습장</span>
            <span className="font-mono text-[12px] text-white/35">ls · cd · cat · pwd · help</span>
          </>
        }
      />
    </div>
  );
}
