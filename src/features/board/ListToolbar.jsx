import { Select } from '../../components/ui/Field';
import { SORTS } from './board';

export default function ListToolbar({ label = '질문', count, sort, onSort, children }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-3">
      <p className="text-[14px] text-ink-2">
        {label} <span className="font-mono text-ink">{count}</span>개
      </p>
      <div className="flex items-center gap-2">
        <Select size="md" aria-label="정렬" className="w-40" value={sort} onChange={(e) => onSort(e.target.value)}>
          {SORTS.map((s) => (
            <option key={s.value} value={s.value}>
              {s.label}
            </option>
          ))}
        </Select>
        {children}
      </div>
    </div>
  );
}
