import { useId, useState } from 'react';
import { PiCaretDown, PiCaretUp, PiCheckCircle } from 'react-icons/pi';
import { Button } from '../../components/ui';
import { cx } from '../../lib/cx';
import { levelInfo } from '../../lib/difficulty';

export default function DraftPreview({ draft, level, confirming, error, onConfirm, onDiscard, onRestart }) {
  const info = levelInfo(draft?.level ?? level);
  const hint = draft?.hint?.trim();
  const [hintOpen, setHintOpen] = useState(false);
  const hintId = useId();

  return (
    <section aria-labelledby="draft-heading">
      <h2 id="draft-heading" className="text-[18px] font-semibold text-ink">
        초안이 준비됐어요
      </h2>
      <p className="mt-1.5 text-[14px] leading-6 text-ink-2">읽어 보고 괜찮으면 등록해 주세요. 어색하면 버리고 설명을 고쳐 다시 만들 수 있어요.</p>

      <article className={cx('mt-6 rounded-md px-6 py-7 sm:px-9 sm:py-9', info.card)}>
        <div className="flex items-center justify-between text-[12px] opacity-70">
          <span>초안</span>
          <span>{info.label}</span>
        </div>
        <h3 className="mt-4 text-[22px] font-bold leading-[1.4] tracking-[-0.02em]">{draft?.title || '제목 없음'}</h3>
        <p className="mt-4 whitespace-pre-wrap text-[16px] leading-[1.85]">{draft?.question?.trim() || '지문이 비어 있어요.'}</p>
      </article>

      {hint ? (
        <div className="mt-4">
          <button
            type="button"
            aria-expanded={hintOpen}
            aria-controls={hintId}
            onClick={() => setHintOpen((open) => !open)}
            className="inline-flex items-center gap-1 rounded-md py-1 text-[14px] font-medium text-ink-2 transition-colors hover:text-ink"
          >
            {hintOpen ? '힌트 접기' : '힌트 보기'}
            {hintOpen ? <PiCaretUp aria-hidden className="size-4" /> : <PiCaretDown aria-hidden className="size-4" />}
          </button>
          <p id={hintId} hidden={!hintOpen} className="mt-2 whitespace-pre-wrap rounded-md bg-paper px-4 py-3 text-[14px] leading-6 text-ink-2">
            {hint}
          </p>
        </div>
      ) : (
        <p className="mt-4 text-[13px] text-mute">힌트 없이 만들어졌어요.</p>
      )}

      <p className="mt-6 flex items-start gap-2 text-[13px] leading-5 text-ink-2">
        <PiCheckCircle aria-hidden className="mt-px size-4 shrink-0 text-moss" />
        실습 환경을 만들었고, 숨겨 둔 풀이로 채점을 통과하는 것까지 확인했어요.
      </p>

      <div className="mt-8 border-t border-line pt-6">
        <div className="flex flex-wrap items-center gap-2">
          <Button size="lg" onClick={onConfirm} loading={confirming}>
            등록하기
          </Button>
          <Button size="lg" variant="outline" onClick={onRestart} disabled={confirming}>
            새로 만들기
          </Button>
          <Button size="lg" variant="danger" onClick={onDiscard} disabled={confirming} className="ml-auto">
            버리기
          </Button>
        </div>
        {error && (
          <p role="alert" className="mt-3 text-[13px] text-coral">
            {error}
          </p>
        )}
        <p className="mt-3 text-[13px] leading-5 text-mute">등록하면 문제 목록에 바로 올라가요. 등록한 문제는 지금은 지울 수 없어요.</p>
      </div>
    </section>
  );
}
