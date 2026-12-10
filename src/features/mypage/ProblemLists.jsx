import { useState } from 'react';
import { Button, ListRow } from '../../components/ui';
import { problemNumber } from '../../lib/format';
import DifficultyTag from '../problems/DifficultyTag';
import ProblemCard from '../problems/ProblemCard';

// 2열·3열 어느 쪽에서도 줄이 딱 떨어지게 6개씩 보여 준다.
const GRID_STEP = 6;

export function BookmarkGrid({ items }) {
  const [shown, setShown] = useState(GRID_STEP);
  const rest = items.length - shown;
  return (
    <>
      <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
        {items.slice(0, shown).map((problem) => (
          <li key={problem.id} className="flex">
            <ProblemCard problem={problem} to={`/problem/${problem.id}`} className="w-full" />
          </li>
        ))}
      </ul>
      {rest > 0 && (
        <div className="mt-8 flex justify-center">
          <Button variant="outline" pill onClick={() => setShown((n) => n + GRID_STEP)}>
            더 보기 <span className="font-mono text-[12px] text-mute">{rest}</span>
          </Button>
        </div>
      )}
    </>
  );
}

export function ProblemList({ items, meta }) {
  return (
    <ul className="border-t border-line">
      {items.map((problem) => {
        const detail = meta?.(problem);
        return (
          <li key={problem.id}>
            <ListRow to={`/problem/${problem.id}`}>
              <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-6">
                <div className="flex min-w-0 flex-1 items-center gap-3">
                  <span className="w-9 shrink-0 font-mono text-[13px] text-mute">{problemNumber(problem.id)}</span>
                  <span className="truncate text-[15px] font-medium text-ink">{problem.title}</span>
                  {problem.level > 0 && <DifficultyTag level={problem.level} />}
                </div>
                {detail && <span className="pl-12 text-[13px] text-mute sm:shrink-0 sm:pl-0">{detail}</span>}
              </div>
            </ListRow>
          </li>
        );
      })}
    </ul>
  );
}
