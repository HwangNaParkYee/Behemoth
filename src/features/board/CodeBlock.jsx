import { PiCopy } from 'react-icons/pi';
import { toast } from '../../components/ui/toast';
import { cx } from '../../lib/cx';

export default function CodeBlock({ code, className }) {
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      toast('명령어를 복사했어요');
    } catch {
      toast('복사하지 못했어요. 직접 골라서 복사해 주세요.', { tone: 'error' });
    }
  };

  return (
    <figure className={cx('overflow-hidden rounded-md bg-ink', className)}>
      <figcaption className="flex items-center justify-between gap-3 py-2 pl-4 pr-2 text-[12px] text-white/50">
        <span className="flex items-center gap-2">
          <span aria-hidden className="font-mono text-lime">
            $
          </span>
          관련 명령어
        </span>
        <button
          type="button"
          onClick={copy}
          className="inline-flex h-7 items-center gap-1.5 rounded-md px-2 text-white/60 transition-colors hover:bg-white/10 hover:text-white"
        >
          <PiCopy aria-hidden className="size-3.5" />
          복사
        </button>
      </figcaption>
      <pre className="scroll-thin overflow-x-auto px-4 pb-4 pt-1 font-mono text-[13px] leading-6 text-paper">
        <code>{code}</code>
      </pre>
    </figure>
  );
}
