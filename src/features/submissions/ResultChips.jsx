import Chip from '../../components/ui/Chip';
import { cx } from '../../lib/cx';

export default function ResultChips({ options, value, onChange, counts = {}, className }) {
  return (
    <div role="group" aria-label="결과" className={cx('flex flex-wrap gap-2', className)}>
      {options.map((option) => (
        <Chip key={option.value} selected={value === option.value} onClick={() => onChange(option.value)}>
          {option.label}
          {counts[option.value] !== undefined && <span className="font-mono text-[12px] opacity-60">{counts[option.value].toLocaleString()}</span>}
        </Chip>
      ))}
    </div>
  );
}
