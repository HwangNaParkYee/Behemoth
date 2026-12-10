import { cx } from '../../lib/cx';

// 터미널에 찍히는 글자만 고정폭으로 쓴다. 한글을 고정폭으로 쓰면 띄어쓰기가 넓게 벌어진다.
const parts = [
  { label: '입력한 것', example: 'find . -mtime +7 | wc -l', terminal: true },
  { label: '나온 것', example: '0', terminal: true },
  { label: '기대한 것', example: '지난주 로그 3개가 잡혀야 해요' },
];

export default function WritingTips({ className }) {
  return (
    <aside className={cx('rounded-md bg-paper p-6', className)}>
      <h2 className="text-[15px] font-semibold text-ink">답이 빨리 달리는 질문</h2>
      <ol className="mt-5 space-y-4">
        {parts.map((part, i) => (
          <li key={part.label} className="flex gap-3">
            <span className="w-3 shrink-0 font-mono text-[14px] font-medium leading-6 text-moss">{i + 1}</span>
            <div className="min-w-0">
              <p className="text-[14px] font-medium leading-6 text-ink">{part.label}</p>
              <p className={cx('mt-0.5 leading-5 text-ink-2', part.terminal ? 'font-mono text-[13px]' : 'text-[14px]')}>{part.example}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className="mt-5 text-[13px] leading-6 text-ink-2">이 세 가지가 있으면 처음 보는 사람도 어디서 막혔는지 바로 알아요.</p>
      <p className="mt-4 border-t border-line pt-4 text-[13px] leading-6 text-mute">
        풀이 스크립트를 통째로 올리기보다 막힌 줄만 보여 주세요. 아직 안 푼 사람도 이 글을 읽어요.
      </p>
    </aside>
  );
}
