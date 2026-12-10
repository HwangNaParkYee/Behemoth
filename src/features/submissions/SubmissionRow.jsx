import { Link } from 'react-router-dom';
import { PiCaretRight } from 'react-icons/pi';
import Avatar from '../../components/ui/Avatar';
import Tag from '../../components/ui/Tag';
import { cx } from '../../lib/cx';
import { formatDate, timeAgo, toDate } from '../../lib/format';

export function VerdictTag({ correct, className }) {
  return (
    <Tag tone={correct ? 'moss' : 'coral'} className={className}>
      {correct ? '정답' : '오답'}
    </Tag>
  );
}

export function SubmittedAt({ value, className }) {
  const date = toDate(value);
  if (!date) return null;
  return (
    <time dateTime={date.toISOString()} title={formatDate(date, 'yyyy년 M월 d일 HH:mm:ss')} className={className}>
      {timeAgo(date)}
    </time>
  );
}

export function Author({ name, mine = false }) {
  return (
    <span className="flex min-w-0 items-center gap-2">
      <Avatar name={name} size="sm" />
      <span className="truncate text-[14px] text-ink">{name}</span>
      {mine && <Tag tone="outline">나</Tag>}
    </span>
  );
}

// 모바일에서는 두 줄(내용 / 번호·작성자·시간), 넓은 화면에서는 칸을 맞춘 한 줄로 보여 준다.
export default function SubmissionRow({ submission, to, author, mine = false, children }) {
  const inner = (
    <>
      <span className="hidden w-16 shrink-0 font-mono text-[13px] text-mute sm:block">#{submission.id}</span>
      <span className="min-w-0 flex-1">
        {children}
        <span className="mt-1.5 flex flex-wrap items-center gap-x-1.5 text-[12px] text-mute sm:hidden">
          <span className="font-mono">#{submission.id}</span>
          {author && (
            <>
              <span aria-hidden>·</span>
              <span>{author}</span>
              {mine && <span className="text-ink-2">(나)</span>}
            </>
          )}
          <span aria-hidden>·</span>
          <SubmittedAt value={submission.createdAt} />
        </span>
      </span>
      {author && (
        <span className="hidden w-40 shrink-0 sm:block">
          <Author name={author} mine={mine} />
        </span>
      )}
      <VerdictTag correct={submission.correct} className="shrink-0" />
      <SubmittedAt value={submission.createdAt} className="hidden w-20 shrink-0 text-right text-[13px] text-mute sm:block" />
      {to && <PiCaretRight aria-hidden className="size-4 shrink-0 text-faint group-hover:text-ink-2" />}
    </>
  );
  const classes = cx('group flex items-center gap-4 border-b border-line py-3.5', to && 'transition-colors hover:bg-paper/60');

  return (
    <li>
      {to ? (
        <Link to={to} className={classes}>
          {inner}
        </Link>
      ) : (
        <div className={classes}>{inner}</div>
      )}
    </li>
  );
}
