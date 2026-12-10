import { useId } from 'react';
import { PiCaretDown, PiMagnifyingGlass, PiXCircleFill } from 'react-icons/pi';
import { cx } from '../../lib/cx';

const base =
  'w-full rounded-md text-ink outline-none ring-1 transition-colors disabled:cursor-not-allowed disabled:text-faint';
const normal = 'bg-fill ring-transparent focus:bg-white focus:ring-ink';
const invalid = 'bg-white ring-coral';

function FieldShell({ id, label, hint, error, trailing, className, children }) {
  return (
    <div className={className}>
      {(label || trailing) && (
        <div className="mb-2 flex items-baseline justify-between gap-3">
          {label && (
            <label htmlFor={id} className="text-[13px] font-medium text-ink-2">
              {label}
            </label>
          )}
          {trailing}
        </div>
      )}
      {children}
      {error ? (
        <p id={`${id}-msg`} className="mt-2 text-[13px] text-coral">
          {error}
        </p>
      ) : (
        hint && (
          <p id={`${id}-msg`} className="mt-2 text-[13px] text-mute">
            {hint}
          </p>
        )
      )}
    </div>
  );
}

export function TextField({ label, hint, error, trailing, icon: Icon, end, className, inputClassName, id, ref, ...props }) {
  const autoId = useId();
  const fieldId = id || autoId;
  return (
    <FieldShell id={fieldId} label={label} hint={hint} error={error} trailing={trailing} className={className}>
      <div className="relative">
        {Icon && <Icon aria-hidden className="pointer-events-none absolute left-4 top-1/2 size-[18px] -translate-y-1/2 text-faint" />}
        <input
          ref={ref}
          id={fieldId}
          aria-invalid={error ? true : undefined}
          aria-describedby={error || hint ? `${fieldId}-msg` : undefined}
          className={cx(base, error ? invalid : normal, 'h-12 text-[15px]', Icon ? 'pl-11' : 'pl-4', end ? 'pr-12' : 'pr-4', inputClassName)}
          {...props}
        />
        {end && <div className="absolute inset-y-0 right-2 flex items-center">{end}</div>}
      </div>
    </FieldShell>
  );
}

export function TextArea({ label, hint, error, trailing, mono = false, className, inputClassName, id, rows = 6, ref, ...props }) {
  const autoId = useId();
  const fieldId = id || autoId;
  return (
    <FieldShell id={fieldId} label={label} hint={hint} error={error} trailing={trailing} className={className}>
      <textarea
        ref={ref}
        id={fieldId}
        rows={rows}
        aria-invalid={error ? true : undefined}
        aria-describedby={error || hint ? `${fieldId}-msg` : undefined}
        className={cx(base, error ? invalid : normal, 'resize-y px-4 py-3', mono ? 'font-mono text-[13.5px] leading-6' : 'text-[15px] leading-7', inputClassName)}
        {...props}
      />
    </FieldShell>
  );
}

export function Select({ label, hint, error, className, selectClassName, id, size = 'lg', children, ...props }) {
  const autoId = useId();
  const fieldId = id || autoId;
  return (
    <FieldShell id={fieldId} label={label} hint={hint} error={error} className={className}>
      <div className="relative">
        <select
          id={fieldId}
          className={cx(
            base,
            error ? invalid : normal,
            'appearance-none pr-10',
            size === 'lg' ? 'h-12 pl-4 text-[15px]' : 'h-10 pl-3.5 text-sm',
            selectClassName,
          )}
          {...props}
        >
          {children}
        </select>
        <PiCaretDown aria-hidden className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-mute" />
      </div>
    </FieldShell>
  );
}

export function SearchField({ value, onChange, onSubmit, placeholder = '검색어를 입력해 주세요', className, size = 'lg', ...props }) {
  return (
    <form
      role="search"
      className={cx('relative', className)}
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit?.(value);
      }}
    >
      <PiMagnifyingGlass aria-hidden className="pointer-events-none absolute left-4 top-1/2 size-[18px] -translate-y-1/2 text-ink-2" />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
        className={cx(base, normal, size === 'lg' ? 'h-12 text-[15px]' : 'h-10 text-sm', 'pl-11 pr-11 [&::-webkit-search-cancel-button]:hidden')}
        {...props}
      />
      {value && (
        <button
          type="button"
          onClick={() => {
            onChange('');
            onSubmit?.('');
          }}
          aria-label="검색어 지우기"
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-faint hover:text-ink-2"
        >
          <PiXCircleFill className="size-[18px]" />
        </button>
      )}
    </form>
  );
}
