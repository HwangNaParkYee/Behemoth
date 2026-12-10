import { useRef } from 'react';
import Pagination from '../../components/ui/Pagination';
import { cx } from '../../lib/cx';
import { PAGE_SIZE } from './board';
import QuestionRow from './QuestionRow';

export default function QuestionList({ articles, problemsById, showProblem = true, page, onPageChange, toolbar, empty, className }) {
  const topRef = useRef(null);
  const totalPages = Math.max(1, Math.ceil(articles.length / PAGE_SIZE));
  const current = Math.min(page, totalPages - 1);
  const rows = articles.slice(current * PAGE_SIZE, (current + 1) * PAGE_SIZE);

  const changePage = (next) => {
    onPageChange(next);
    topRef.current?.scrollIntoView({ block: 'start' });
  };

  return (
    <div ref={topRef} className={cx('scroll-mt-24', className)}>
      {toolbar}
      {rows.length ? (
        <ul>
          {rows.map((article) => (
            <QuestionRow key={article.id} article={article} problem={problemsById?.get(article.problemId)} showProblem={showProblem} />
          ))}
        </ul>
      ) : (
        empty
      )}
      <Pagination className="mt-10" page={current} totalPages={totalPages} onChange={changePage} />
    </div>
  );
}
