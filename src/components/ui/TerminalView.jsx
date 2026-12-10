import { useEffect, useMemo, useRef, useState } from 'react';
import { cx } from '../../lib/cx';
import Spinner from './Spinner';

const lineTone = {
  output: 'text-[#EDEDE6]',
  error: 'text-[#FF9A9A]',
  system: 'text-white/45',
  success: 'text-lime',
};

export default function TerminalView({
  lines,
  history: historyProp,
  prompt = '$',
  onSubmit,
  onClear,
  disabled = false,
  disabledHint,
  busy = false,
  header,
  placeholder,
  autoFocus = false,
  className,
  bodyClassName,
}) {
  const [value, setValue] = useState('');
  const [cursor, setCursor] = useState(null);
  const inputRef = useRef(null);
  const scrollRef = useRef(null);

  const pinnedRef = useRef(true);

  const history = useMemo(
    () => historyProp ?? lines.filter((l) => l.kind === 'input' && l.text.trim()).map((l) => l.text),
    [historyProp, lines],
  );

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
    pinnedRef.current = true;
  }, [lines, busy, disabled]);

  // 패널 높이가 바뀌어도 맨 아래를 보고 있었다면 계속 맨 아래를 보여 준다.
  useEffect(() => {
    const el = scrollRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return undefined;
    const onScroll = () => {
      pinnedRef.current = el.scrollHeight - el.scrollTop - el.clientHeight < 24;
    };
    const observer = new ResizeObserver(() => {
      if (pinnedRef.current) el.scrollTop = el.scrollHeight;
    });
    el.addEventListener('scroll', onScroll, { passive: true });
    observer.observe(el);
    return () => {
      el.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!busy && !disabled && autoFocus) inputRef.current?.focus();
  }, [busy, disabled, autoFocus]);

  const onKeyDown = (e) => {
    // 한글을 조합하는 중에 누른 Enter는 글자를 확정하는 키라서 명령으로 보내지 않는다.
    if (e.nativeEvent.isComposing || e.keyCode === 229) return;
    if (e.key === 'Enter') {
      e.preventDefault();
      const command = value;
      setValue('');
      setCursor(null);
      onSubmit?.(command);
      return;
    }
    if (e.key === 'ArrowUp' && history.length) {
      e.preventDefault();
      const next = cursor === null ? history.length - 1 : Math.max(0, cursor - 1);
      setCursor(next);
      setValue(history[next]);
      return;
    }
    if (e.key === 'ArrowDown' && cursor !== null) {
      e.preventDefault();
      const next = cursor + 1;
      if (next >= history.length) {
        setCursor(null);
        setValue('');
      } else {
        setCursor(next);
        setValue(history[next]);
      }
      return;
    }
    if (e.key === 'l' && e.ctrlKey) {
      e.preventDefault();
      onClear?.();
    }
  };

  return (
    <div className={cx('flex min-h-0 flex-col overflow-hidden rounded-md bg-ink text-[#EDEDE6]', className)}>
      {header && <div className="flex min-h-11 items-center justify-between gap-3 border-b border-white/10 px-4 py-2 text-[13px]">{header}</div>}
      <div
        ref={scrollRef}
        role="log"
        onClick={() => {
          if (!window.getSelection()?.toString()) inputRef.current?.focus();
        }}
        className={cx('scroll-thin min-h-0 flex-1 cursor-text overflow-y-auto px-4 py-3 font-mono text-[13.5px] leading-6', bodyClassName)}
      >
        {lines.map((line, i) =>
          line.kind === 'input' ? (
            <div key={line.id ?? i} className="flex gap-2 whitespace-pre-wrap [overflow-wrap:anywhere]">
              <span className="shrink-0 text-lime">{line.prompt ?? prompt}</span>
              <span className="text-white">{line.text}</span>
            </div>
          ) : (
            <div key={line.id ?? i} className={cx('whitespace-pre-wrap [overflow-wrap:anywhere]', lineTone[line.kind] ?? lineTone.output)}>
              {line.text}
            </div>
          ),
        )}
        {disabled ? (
          disabledHint && <div className="text-white/45">{disabledHint}</div>
        ) : (
          <div className="flex items-center gap-2">
            <span className="shrink-0 text-lime">{prompt}</span>
            {busy ? (
              <Spinner className="text-lime" label="명령어를 실행하는 중" />
            ) : (
              <input
                ref={inputRef}
                value={value}
                onChange={(e) => {
                  setValue(e.target.value);
                  setCursor(null);
                }}
                onKeyDown={onKeyDown}
                placeholder={placeholder}
                aria-label="명령어 입력"
                spellCheck={false}
                autoComplete="off"
                autoCapitalize="off"
                autoCorrect="off"
                className="min-w-0 flex-1 bg-transparent text-white caret-lime outline-none placeholder:text-white/30"
              />
            )}
          </div>
        )}
      </div>
    </div>
  );
}
