import { Link } from 'react-router-dom';
import { PiChatCircle, PiHeart } from 'react-icons/pi';
import Avatar from '../../components/ui/Avatar';
import { cx } from '../../lib/cx';
import { problemNumber, timeAgo } from '../../lib/format';

export default function QuestionRow({ article, problem, showProblem = true }) {
  const comments = article.comments ?? 0;

  return (
    <li className="relative border-b border-line transition-colors hover:bg-paper/60">
      <div className="py-5">
        {showProblem && (
          // 행 전체는 질문으로 가는 링크라서, 문제 링크는 그 위로 올려 따로 누를 수 있게 한다.
          <Link
            to={`/problem/${article.problemId}`}
            className="relative z-10 mb-2 inline-flex h-6 max-w-full items-center gap-1.5 rounded-full bg-oat px-2.5 text-[12px] text-ink-2 transition-colors hover:bg-line hover:text-ink"
          >
            <span className="font-mono text-mute">#{problemNumber(article.problemId)}</span>
            {problem && <span className="truncate">{problem.title}</span>}
          </Link>
        )}
        <h2 className="line-clamp-2 text-[16px] font-medium leading-[1.55] text-ink">
          <Link to={`/questions/${article.id}`} className="after:absolute after:inset-0 after:content-['']">
            {article.title}
          </Link>
        </h2>
        <div className="mt-2.5 flex items-center gap-2 text-[13px] text-mute">
          <Avatar name={article.author ?? ''} size="sm" />
          <span className="min-w-0 truncate text-ink-2">{article.author}</span>
          <span aria-hidden className="text-faint">
            ·
          </span>
          <time dateTime={article.updatedAt} className="shrink-0">
            {timeAgo(article.updatedAt)}
          </time>
          <span className="ml-auto flex shrink-0 items-center gap-3 pl-2 font-mono text-[12px]">
            <span className="flex items-center gap-1">
              <PiHeart aria-hidden className="size-4" />
              <span className="sr-only">좋아요</span>
              {article.likes}
            </span>
            <span className={cx('flex items-center gap-1', comments === 0 && 'text-faint')}>
              <PiChatCircle aria-hidden className="size-4" />
              <span className="sr-only">댓글</span>
              {comments}
            </span>
          </span>
        </div>
      </div>
    </li>
  );
}
