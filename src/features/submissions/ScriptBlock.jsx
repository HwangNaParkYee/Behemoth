import { PiCopy } from 'react-icons/pi';
import Button from '../../components/ui/Button';
import { toast } from '../../components/ui/toast';

export default function ScriptBlock({ script }) {
  const lines = script.replace(/\n+$/, '').split('\n');

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(script);
      toast('스크립트를 복사했어요', { tone: 'success' });
    } catch {
      toast('복사하지 못했어요. 직접 선택해서 복사해 주세요.', { tone: 'error' });
    }
  };

  return (
    <figure className="overflow-hidden rounded-md bg-ink text-[#EDEDE6]">
      <figcaption className="flex min-h-11 items-center justify-between gap-3 border-b border-white/10 py-2 pl-4 pr-2 text-[13px]">
        <span className="font-mono text-white/70">
          answer.sh
          <span className="text-white/40">
            {' '}
            · {lines.length}줄 · {script.length}자
          </span>
        </span>
        <Button variant="dark" size="sm" onClick={copy}>
          <PiCopy aria-hidden className="size-4" />
          복사하기
        </Button>
      </figcaption>
      <pre className="scroll-thin overflow-x-auto py-4 font-mono text-[13.5px] leading-6">
        <code className="block min-w-max">
          {lines.map((line, i) => (
            <span key={i} className="flex">
              <span aria-hidden className="w-12 shrink-0 select-none pr-4 text-right text-white/30">
                {i + 1}
              </span>
              <span className="whitespace-pre pr-6">{line || ' '}</span>
            </span>
          ))}
        </code>
      </pre>
    </figure>
  );
}
