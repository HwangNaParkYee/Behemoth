import { errorMessage } from '../../api';
import { Button } from '../../components/ui';
import { cx } from '../../lib/cx';

export default function InlineError({ title, error, onRetry, className }) {
  return (
    <div role="alert" className={cx('flex flex-col items-start gap-4 rounded-md bg-paper px-5 py-5 sm:flex-row sm:items-center sm:justify-between', className)}>
      <div>
        <p className="text-[15px] font-semibold text-ink">{title}</p>
        <p className="mt-0.5 text-[13px] text-mute">{errorMessage(error)}</p>
      </div>
      <Button variant="outline" size="sm" onClick={onRetry}>
        다시 불러오기
      </Button>
    </div>
  );
}
