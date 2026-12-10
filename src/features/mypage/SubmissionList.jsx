import { useRef, useState } from 'react';
import { ListRow, Pagination, Tag } from '../../components/ui';
import { formatDate, problemNumber, timeAgo, toDate } from '../../lib/format';

const PAGE_SIZE = 15;

function firstLine(answer) {
  const lines = (answer ?? '').split('\n').map((line) => line.trim()).filter(Boolean);
  if (!lines.length) return null;
  return lines.length > 1 ? `${lines[0]}  (+${lines.length - 1}줄)` : lines[0];
}

function SubmissionRow({ submission, problem }) {
  const command = firstLine(submission.answer);
  const at = toDate(submission.createdAt);
  return (
    <ListRow to={`/submission/${submission.id}`}>
      <div className="flex items-start gap-3 sm:items-center sm:gap-4">
        <Tag tone={submission.correct ? 'lime' : 'coral'} className="mt-px sm:mt-0">
          {submission.correct ? '정답' : '오답'}
        </Tag>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[15px] text-ink">
            <span className="mr-2 font-mono text-[13px] text-mute">{problemNumber(submission.problemId)}</span>
            {problem?.title ?? `문제 ${submission.problemId}`}
          </p>
          {command && <p className="mt-0.5 truncate font-mono text-[12px] text-mute">$ {command}</p>}
        </div>
        {at && (
          <time dateTime={formatDate(at, "yyyy-MM-dd'T'HH:mm")} title={formatDate(at, 'yyyy.MM.dd HH:mm')} className="shrink-0 text-[13px] text-mute">
            {timeAgo(at)}
          </time>
        )}
      </div>
    </ListRow>
  );
}

export default function SubmissionList({ items, byId }) {
  const [page, setPage] = useState(0);
  const topRef = useRef(null);
  const totalPages = Math.ceil(items.length / PAGE_SIZE);
  const current = Math.min(page, Math.max(0, totalPages - 1));
  const correct = items.filter((item) => item.correct).length;

  const go = (next) => {
    setPage(next);
    const top = topRef.current?.getBoundingClientRect().top ?? 0;
    if (top < 0) topRef.current.scrollIntoView({ block: 'start' });
  };

  return (
    <div ref={topRef} className="scroll-mt-24">
      <p className="mb-3 text-[13px] text-mute">
        {items.length.toLocaleString()}번 냈고, 그중 {correct.toLocaleString()}번 맞혔어요.
      </p>
      <ul className="border-t border-line">
        {items.slice(current * PAGE_SIZE, (current + 1) * PAGE_SIZE).map((submission) => (
          <li key={submission.id}>
            <SubmissionRow submission={submission} problem={byId.get(submission.problemId)} />
          </li>
        ))}
      </ul>
      <Pagination className="mt-8" page={current} totalPages={totalPages} onChange={go} />
    </div>
  );
}
