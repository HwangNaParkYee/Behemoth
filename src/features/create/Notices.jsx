import { PiX } from 'react-icons/pi';
import { Button } from '../../components/ui';
import { cx } from '../../lib/cx';

function Notice({ tone = 'neutral', title, children, action, onClose }) {
  return (
    <div role={tone === 'error' ? 'alert' : 'status'} className={cx('relative rounded-md py-4 pl-5 pr-12', tone === 'error' ? 'bg-coral/10' : 'bg-paper')}>
      <p className="text-[15px] font-semibold text-ink">{title}</p>
      <div className="mt-1 space-y-0.5 text-[14px] leading-6 text-ink-2">{children}</div>
      {action && <div className="mt-3">{action}</div>}
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="알림 닫기"
          className="absolute right-2.5 top-2.5 rounded-md p-1.5 text-mute transition-colors hover:bg-white/70 hover:text-ink"
        >
          <PiX className="size-4" />
        </button>
      )}
    </div>
  );
}

const ADVICE = {
  INVALID_PROMPT: '리눅스 명령어로 해낼 수 있는 작업인지, 무엇을 하면 끝나는지 적어서 다시 요청해 보세요.',
  TIMEOUT: '같은 설명으로 다시 요청해도 돼요.',
};

export function FailureNotice({ failure, onClose }) {
  return (
    <Notice tone="error" title="문제를 만들지 못했어요" onClose={onClose}>
      <p>{failure?.message || '문제를 만드는 중에 오류가 생겼어요.'}</p>
      <p>{ADVICE[failure?.type] ?? '적었던 설명은 아래에 그대로 있어요. 고치거나 그대로 다시 요청해 보세요.'}</p>
    </Notice>
  );
}

export function StatusNotice({ notice, onClose }) {
  if (notice.kind === 'conflict') {
    return (
      <Notice title="이미 만들고 있는 문제가 있어요" onClose={onClose}>
        <p>다른 브라우저나 기기에서 요청한 것 같아요. 그 진행 상황은 여기서 볼 수 없어요.</p>
        <p>요청한 지 5분이 지나면 정리되니, 그 뒤에 다시 요청해 주세요.</p>
      </Notice>
    );
  }
  if (notice.kind === 'completed') {
    return (
      <Notice
        title="이 초안은 이미 등록됐어요"
        onClose={onClose}
        action={
          <Button variant="outline" size="sm" to={`/problem/${notice.problemId}`}>
            문제 보러 가기
          </Button>
        }
      >
        <p>다른 탭에서 등록을 마쳤어요.</p>
      </Notice>
    );
  }
  if (notice.kind === 'expired') {
    return (
      <Notice title="초안이 사라졌어요" onClose={onClose}>
        <p>등록하지 않은 초안은 24시간 동안만 보관돼요. 적었던 설명은 남겨 두었으니 다시 요청할 수 있어요.</p>
      </Notice>
    );
  }
  return (
    <Notice title="요청을 찾지 못했어요" onClose={onClose}>
      <p>취소됐거나 보관 기간이 지났어요. 적었던 설명은 남겨 두었으니 다시 요청해 주세요.</p>
    </Notice>
  );
}
