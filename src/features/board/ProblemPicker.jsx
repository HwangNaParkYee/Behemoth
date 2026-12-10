import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { PiMagnifyingGlass } from 'react-icons/pi';
import Button from '../../components/ui/Button';
import Spinner from '../../components/ui/Spinner';
import { cx } from '../../lib/cx';
import { levelInfo } from '../../lib/difficulty';
import { problemNumber } from '../../lib/format';
import DifficultyTag from '../problems/DifficultyTag';
import ProblemCover from './ProblemCover';

const MAX_OPTIONS = 50;

function searchProblems(problems, query) {
  const q = query.trim().toLowerCase().replace(/^#/, '');
  const sorted = [...problems].sort((a, b) => a.id - b.id);
  if (!q) return sorted;
  const number = /^\d+$/.test(q) ? String(Number(q)) : null;
  return sorted
    .filter((p) => p.title.toLowerCase().includes(q) || (number !== null && String(p.id).startsWith(number)))
    .sort((a, b) => Number(String(b.id) === number) - Number(String(a.id) === number));
}

function FieldLabel({ id, htmlFor, children }) {
  const Tag = htmlFor ? 'label' : 'p';
  return (
    <Tag id={id} htmlFor={htmlFor} className="mb-2 block text-[13px] font-medium text-ink-2">
      {children}
    </Tag>
  );
}

export default function ProblemPicker({ problems, byId, value, onChange, locked = false, error, loading = false, loadError, onRetry, inputRef }) {
  const baseId = useId();
  const inputId = `${baseId}-input`;
  const listId = `${baseId}-list`;
  const optionId = (id) => `${baseId}-option-${id}`;
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const listRef = useRef(null);
  const focusNext = useRef(null);

  const selected = value != null ? byId.get(value) : undefined;
  const showSelected = value != null && (locked || Boolean(selected) || Boolean(loadError));
  const results = useMemo(() => searchProblems(problems ?? [], query), [problems, query]);
  const options = results.slice(0, MAX_OPTIONS);

  useEffect(() => {
    if (open) listRef.current?.querySelector(`[data-index="${active}"]`)?.scrollIntoView({ block: 'nearest' });
  }, [open, active]);

  // 고르고 나면 "바꾸기"로, 바꾸기를 누르면 검색창으로 포커스를 옮겨 키보드 흐름이 끊기지 않게 한다.
  const focusOnMount = (target) => (el) => {
    if (target === 'input' && inputRef) inputRef.current = el;
    if (el && focusNext.current === target) {
      focusNext.current = null;
      el.focus();
    }
  };

  const pick = (problem) => {
    focusNext.current = 'change';
    setQuery('');
    setOpen(false);
    setActive(0);
    onChange(problem.id);
  };

  const reset = () => {
    focusNext.current = 'input';
    setOpen(true);
    onChange(null);
  };

  const onKeyDown = (e) => {
    // 한글을 조합하는 중에 누른 Enter는 글자를 확정하는 키라서 건너뛴다.
    if (e.nativeEvent.isComposing || e.keyCode === 229) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (!open) setOpen(true);
      else setActive((i) => Math.min(i + 1, options.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
    } else if (e.key === 'Enter' && open) {
      e.preventDefault();
      if (options[active]) pick(options[active]);
    } else if (e.key === 'Escape') {
      if (open) {
        e.preventDefault();
        setOpen(false);
      } else if (query) {
        setQuery('');
      }
    }
  };

  if (showSelected) {
    return (
      <div>
        <FieldLabel id={`${baseId}-label`}>문제</FieldLabel>
        <div role="group" aria-labelledby={`${baseId}-label`} className="flex items-center gap-3 rounded-md bg-fill py-2.5 pl-3 pr-2">
          <ProblemCover problemId={value} level={selected?.level} />
          <div className="min-w-0 flex-1">
            <p className="truncate text-[15px] font-medium text-ink">{selected?.title ?? `문제 ${value}`}</p>
            <p className="mt-0.5 text-[12px] text-mute">
              <span className="font-mono">#{problemNumber(value)}</span>
              {selected && ` · ${levelInfo(selected.level).label}`}
            </p>
          </div>
          {!locked && (
            <Button ref={focusOnMount('change')} variant="ghost" size="sm" onClick={reset} aria-label="다른 문제 고르기">
              바꾸기
            </Button>
          )}
        </div>
        {locked && <p className="mt-2 text-[13px] text-mute">올린 질문의 문제는 바꿀 수 없어요.</p>}
      </div>
    );
  }

  if (!problems && loadError) {
    return (
      <div>
        <FieldLabel>문제</FieldLabel>
        <div className="flex items-center justify-between gap-3 rounded-md bg-fill py-2.5 pl-4 pr-2.5">
          <p className="text-[14px] text-ink-2">문제 목록을 불러오지 못했어요.</p>
          <Button variant="outline" size="sm" onClick={onRetry}>
            다시 불러오기
          </Button>
        </div>
        {error && <p className="mt-2 text-[13px] text-coral">{error}</p>}
      </div>
    );
  }

  if (!problems || loading) {
    return (
      <div>
        <FieldLabel>문제</FieldLabel>
        <div className="flex h-12 items-center gap-2.5 rounded-md bg-fill px-4 text-[15px] text-faint">
          <Spinner className="text-mute" />
          문제 목록을 불러오는 중이에요
        </div>
      </div>
    );
  }

  return (
    <div>
      <FieldLabel htmlFor={inputId}>문제</FieldLabel>
      <div className="relative">
        <PiMagnifyingGlass aria-hidden className="pointer-events-none absolute left-4 top-1/2 size-[18px] -translate-y-1/2 text-faint" />
        <input
          ref={focusOnMount('input')}
          id={inputId}
          type="text"
          role="combobox"
          aria-expanded={open}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={open && options[active] ? optionId(options[active].id) : undefined}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${inputId}-msg` : undefined}
          autoComplete="off"
          spellCheck={false}
          placeholder="문제 번호나 제목으로 찾아보세요"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActive(0);
            setOpen(true);
          }}
          // 포커스만으로는 열지 않는다. 검증에 걸려 포커스가 왔을 때 목록이 오류 문구를 가리지 않게.
          onClick={() => setOpen(true)}
          onBlur={() => setOpen(false)}
          onKeyDown={onKeyDown}
          className={cx(
            'h-12 w-full rounded-md pl-11 pr-4 text-[15px] text-ink outline-none ring-1 transition-colors',
            error ? 'bg-white ring-coral' : 'bg-fill ring-transparent focus:bg-white focus:ring-ink',
          )}
        />
        {open && (
          <ul
            ref={listRef}
            id={listId}
            role="listbox"
            aria-label="문제 목록"
            className="absolute inset-x-0 top-full z-30 mt-2 max-h-72 overflow-y-auto rounded-md border border-line bg-white py-1 shadow-float"
          >
            {options.map((problem, i) => (
              <li
                key={problem.id}
                id={optionId(problem.id)}
                role="option"
                aria-selected={i === active}
                data-index={i}
                onMouseDown={(e) => e.preventDefault()}
                onMouseMove={() => setActive(i)}
                onClick={() => pick(problem)}
                className={cx('flex cursor-pointer items-center gap-3 px-4 py-2.5', i === active && 'bg-paper')}
              >
                <span className="w-8 shrink-0 font-mono text-[13px] text-mute">{problemNumber(problem.id)}</span>
                <span className="min-w-0 flex-1 truncate text-[14px] text-ink">{problem.title}</span>
                <DifficultyTag level={problem.level} />
              </li>
            ))}
            {!options.length && (
              <li role="presentation" className="px-4 py-3 text-[14px] text-mute">
                {query.trim() ? `‘${query.trim()}’에 맞는 문제가 없어요` : '아직 등록된 문제가 없어요'}
              </li>
            )}
            {results.length > MAX_OPTIONS && (
              <li role="presentation" className="border-t border-line px-4 py-2.5 text-[12px] text-mute">
                {results.length - MAX_OPTIONS}개가 더 있어요. 번호나 제목을 더 적어 보세요.
              </li>
            )}
          </ul>
        )}
      </div>
      {error && (
        <p id={`${inputId}-msg`} className="mt-2 text-[13px] text-coral">
          {error}
        </p>
      )}
    </div>
  );
}
