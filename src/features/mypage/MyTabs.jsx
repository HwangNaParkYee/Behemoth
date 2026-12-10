import { useSearchParams } from 'react-router-dom';
import { PiPlus } from 'react-icons/pi';
import { errorMessage } from '../../api';
import { useAuth } from '../../auth/AuthContext';
import { Button, EmptyState, Loading, Tabs } from '../../components/ui';
import { formatPercent, timeAgo } from '../../lib/format';
import { readTask } from '../create/taskStore';
import { BookmarkGrid, ProblemList } from './ProblemLists';
import SubmissionList from './SubmissionList';

const TABS = [
  { value: 'bookmarks', label: '북마크' },
  { value: 'solved', label: '푼 문제' },
  { value: 'retry', label: '다시 볼 문제' },
  { value: 'created', label: '만든 문제' },
  { value: 'submissions', label: '제출 기록' },
];

function Panel({ source, empty, children }) {
  if (source.error) {
    return (
      <EmptyState
        art="error"
        title="목록을 불러오지 못했어요"
        action={
          <Button variant="outline" onClick={source.reload}>
            다시 불러오기
          </Button>
        }
      >
        {errorMessage(source.error)}
      </EmptyState>
    );
  }
  if (!source.items) return <Loading />;
  if (!source.items.length) return empty;
  return children(source.items);
}

function GoTo({ to, children }) {
  return (
    <Button variant="outline" size="sm" pill to={to}>
      {children}
    </Button>
  );
}

function firstProblem(problems) {
  return problems?.reduce((first, p) => (!first || p.id < first.id ? p : first), null) ?? null;
}

function BookmarksPanel({ data }) {
  return (
    <Panel
      source={data.bookmarks}
      empty={
        <EmptyState art="search" title="북마크한 문제가 없어요" action={<GoTo to="/problems">문제 둘러보기</GoTo>}>
          나중에 다시 풀고 싶은 문제는 문제 화면에서 북마크해 두세요.
        </EmptyState>
      }
    >
      {(items) => <BookmarkGrid items={items} />}
    </Panel>
  );
}

function SolvedPanel({ data }) {
  const first = firstProblem(data.problems.data);
  const meta = (problem) => {
    const solvedOn = data.history.get(problem.id)?.solvedOn;
    if (!solvedOn) return null;
    return solvedOn === 1 ? '한 번에 맞혔어요' : `${solvedOn}번째 제출에 맞혔어요`;
  };
  return (
    <Panel
      source={data.solved}
      empty={
        <EmptyState
          art="empty"
          title="아직 푼 문제가 없어요"
          action={first ? <GoTo to={`/problem/${first.id}`}>{first.id}번 문제 풀기</GoTo> : <GoTo to="/problems">문제 보러 가기</GoTo>}
        >
          {first ? `${first.id}번 ‘${first.title}’부터 풀어 볼까요?` : '문제를 풀어 맞히면 여기에 모여요.'}
        </EmptyState>
      }
    >
      {(items) => <ProblemList items={items} meta={meta} />}
    </Panel>
  );
}

function RetryPanel({ data }) {
  const submitted = (data.stats.data?.totalSubmissions ?? data.submissions.items?.length ?? 0) > 0;
  const meta = (problem) => {
    const entry = data.history.get(problem.id);
    if (!entry) return null;
    return entry.last ? `${entry.count}번 제출 · ${timeAgo(entry.last)}` : `${entry.count}번 제출`;
  };
  return (
    <Panel
      source={data.retry}
      empty={
        submitted ? (
          <EmptyState art="done" title="다시 볼 문제가 없어요" action={<GoTo to="/problems">다른 문제 풀기</GoTo>}>
            낸 문제는 모두 맞혔어요. 틀리고 남겨 둔 문제가 생기면 여기에 모여요.
          </EmptyState>
        ) : (
          <EmptyState art="empty" title="다시 볼 문제가 없어요" action={<GoTo to="/problems">문제 보러 가기</GoTo>}>
            제출했다가 틀린 문제가 여기에 모여요.
          </EmptyState>
        )
      }
    >
      {(items) => <ProblemList items={items} meta={meta} />}
    </Panel>
  );
}

// 이 브라우저에서 시작한 생성 요청이 남아 있으면 이어서 볼 수 있게 알려 준다. 상태는 마지막으로 확인한 값이다.
function UnfinishedDraft({ task }) {
  const ready = task.status === 'READY';
  return (
    <div className="mb-6 flex flex-col items-start gap-3 rounded-md bg-paper px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="text-[15px] font-semibold text-ink">{ready ? '확인을 기다리는 초안이 있어요' : '만들고 있는 문제가 있어요'}</p>
        <p className="mt-0.5 text-[13px] text-mute">
          {ready ? '등록하지 않은 초안은 24시간이 지나면 사라져요.' : '문제 만들기 화면에서 진행 상황을 볼 수 있어요.'}
        </p>
      </div>
      <Button variant="outline" size="sm" to="/problem-create">
        이어서 보기
      </Button>
    </div>
  );
}

function CreatedPanel({ data }) {
  const { user } = useAuth();
  const stored = user ? readTask(user.username) : null;
  const unfinished = stored && (stored.status === 'PENDING' || stored.status === 'READY') ? stored : null;
  const meta = (problem) => (data.byId.has(problem.id) ? `정답률 ${formatPercent(problem.correctRate)} · 북마크 ${problem.likes}` : null);
  return (
    <>
      {unfinished && <UnfinishedDraft task={unfinished} />}
      <Panel
        source={data.created}
        empty={
          <EmptyState art="empty" title="아직 만든 문제가 없어요" action={<GoTo to="/problem-create">문제 만들기</GoTo>}>
            연습하고 싶은 걸 적으면 문제와 실습 환경이 준비돼요.
          </EmptyState>
        }
      >
        {(items) => (
          <>
            {!unfinished && (
              <div className="-mt-2 mb-2 flex justify-end">
                <Button variant="ghost" size="sm" to="/problem-create">
                  <PiPlus aria-hidden className="size-4" />새로 만들기
                </Button>
              </div>
            )}
            <ProblemList items={items} meta={meta} />
          </>
        )}
      </Panel>
    </>
  );
}

function SubmissionsPanel({ data }) {
  return (
    <Panel
      source={data.submissions}
      empty={
        <EmptyState art="sleep" title="아직 제출한 기록이 없어요" action={<GoTo to="/problems">문제 보러 가기</GoTo>}>
          문제를 풀고 제출하면 채점 결과가 여기에 쌓여요.
        </EmptyState>
      }
    >
      {(items) => <SubmissionList items={items} byId={data.byId} />}
    </Panel>
  );
}

const PANELS = {
  bookmarks: BookmarksPanel,
  solved: SolvedPanel,
  retry: RetryPanel,
  created: CreatedPanel,
  submissions: SubmissionsPanel,
};

export default function MyTabs({ data, className }) {
  const [params, setParams] = useSearchParams();
  const requested = params.get('tab');
  const tab = TABS.some((t) => t.value === requested) ? requested : 'bookmarks';
  const items = TABS.map((t) => ({ ...t, count: data[t.value].count }));
  const ActivePanel = PANELS[tab];

  return (
    <section aria-label="내 문제와 제출 기록" className={className}>
      <Tabs items={items} value={tab} onChange={(value) => setParams(value === 'bookmarks' ? {} : { tab: value }, { replace: true })} />
      <div role="tabpanel" aria-label={TABS.find((t) => t.value === tab).label} className="pt-6">
        <ActivePanel data={data} />
      </div>
    </section>
  );
}
