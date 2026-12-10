import { useEffect, useState } from 'react';
import { cx } from '../../lib/cx';

let listeners = [];
let nextId = 1;

export function toast(message, { tone = 'default', duration = 2600 } = {}) {
  const item = { id: nextId++, message, tone, duration };
  listeners.forEach((listener) => listener(item));
}

export function Toaster() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    const listener = (item) => {
      setItems((prev) => [...prev.slice(-2), item]);
      setTimeout(() => setItems((prev) => prev.filter((t) => t.id !== item.id)), item.duration);
    };
    listeners.push(listener);
    return () => {
      listeners = listeners.filter((l) => l !== listener);
    };
  }, []);

  return (
    <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-6 z-[60] flex flex-col items-center gap-2 px-4">
      {items.map((t) => (
        <div
          key={t.id}
          className={cx(
            'pointer-events-auto flex max-w-md items-center gap-2 rounded-full px-5 py-3 text-sm text-white shadow-float',
            t.tone === 'error' ? 'bg-coral' : 'bg-ink',
          )}
        >
          {t.tone === 'success' && <span className="size-1.5 shrink-0 rounded-full bg-lime" />}
          {t.message}
        </div>
      ))}
    </div>
  );
}
