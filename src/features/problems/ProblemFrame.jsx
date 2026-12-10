import { Link, NavLink } from 'react-router-dom';
import Container from '../../components/layout/Container';
import EmptyState from '../../components/ui/EmptyState';
import Button from '../../components/ui/Button';
import { cx } from '../../lib/cx';
import { formatPercent, problemNumber } from '../../lib/format';
import DifficultyTag from './DifficultyTag';
import { useProblemSummary } from './useProblemSummary';

export function ProblemTabs({ problemId, className }) {
  const tabs = [
    { to: `/problem/${problemId}`, label: '문제', end: true },
    { to: `/problem/${problemId}/questions`, label: '질문' },
    { to: `/problem/${problemId}/submissions`, label: '제출 현황' },
    { to: `/problem/${problemId}/my-submissions`, label: '내 제출' },
  ];
  return (
    <nav className={cx('flex gap-6 overflow-x-auto overflow-y-hidden border-b border-line [scrollbar-width:none]', className)}>
      {tabs.map((tab) => (
        <NavLink
          key={tab.to}
          to={tab.to}
          end={tab.end}
          className={({ isActive }) =>
            cx(
              '-mb-px shrink-0 border-b-2 pb-3 pt-1 text-[15px] transition-colors',
              isActive ? 'border-ink font-semibold text-ink' : 'border-transparent text-mute hover:text-ink-2',
            )
          }
        >
          {tab.label}
        </NavLink>
      ))}
    </nav>
  );
}

export default function ProblemFrame({ problemId, children }) {
  const { problem, loading, notFound } = useProblemSummary(problemId);

  if (notFound) {
    return (
      <Container className="py-10">
        <EmptyState art="lost" title="없는 문제예요" action={<Button variant="outline" to="/problems">문제 목록으로</Button>}>
          주소가 바뀌었거나 삭제된 문제일 수 있어요.
        </EmptyState>
      </Container>
    );
  }

  return (
    <>
      <Container className="pt-10">
        <div className="flex items-center gap-2 font-mono text-[13px] text-mute">
          <Link to="/problems" className="hover:text-ink">
            problems
          </Link>
          <span>/</span>
          <span>#{problemNumber(problemId)}</span>
        </div>
        <div className="mt-3 flex min-h-10 flex-wrap items-center gap-x-4 gap-y-2">
          <h1 className="text-[28px] font-bold leading-tight tracking-[-0.01em] text-ink">
            {problem?.title ?? (loading ? ' ' : `문제 ${problemId}`)}
          </h1>
          {problem && <DifficultyTag level={problem.level} />}
          {problem && <span className="text-[13px] text-mute">정답률 {formatPercent(problem.correctRate)}</span>}
        </div>
        <ProblemTabs problemId={problemId} className="mt-6" />
      </Container>
      <Container className="py-8">{children}</Container>
    </>
  );
}
