import { Link, useNavigate, useParams } from 'react-router-dom';
import { PiLockSimple } from 'react-icons/pi';
import { errorMessage, problemsApi, reviewsApi } from '../api';
import { useAuth } from '../auth/AuthContext';
import Container from '../components/layout/Container';
import { Ascii, Avatar, Button, EmptyState, Loading, Tag, toast } from '../components/ui';
import DifficultyTag from '../features/problems/DifficultyTag';
import ScriptBlock from '../features/submissions/ScriptBlock';
import { SubmittedAt } from '../features/submissions/SubmissionRow';
import { saveDraft } from '../features/workspace/draft';
import { formatDate, problemNumber } from '../lib/format';
import { useApi } from '../lib/useApi';
import { useTitle } from '../lib/useTitle';

export default function SubmissionDetail() {
  const { submissionId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const valid = /^\d+$/.test(submissionId ?? '');
  const submission = useApi(() => reviewsApi.detail(submissionId), [submissionId], { enabled: valid });
  const problems = useApi(() => problemsApi.list(), []);
  const missing = !valid || submission.error?.code === 'R-40401';
  useTitle(missing ? '없는 제출 기록' : `제출 #${submissionId}`);

  if (missing) {
    return (
      <Container className="flex flex-1 items-center justify-center py-16">
        <EmptyState
          art="lost"
          title="없는 제출 기록이에요"
          action={
            <Button variant="outline" to="/submissions">
              제출 현황으로
            </Button>
          }
        >
          주소를 다시 확인하거나 제출 현황에서 찾아 주세요.
        </EmptyState>
      </Container>
    );
  }

  if (!submission.data) {
    return submission.error ? (
      <Container className="flex flex-1 items-center justify-center py-16">
        <EmptyState
          art="error"
          title="제출 기록을 불러오지 못했어요"
          action={
            <Button variant="outline" onClick={submission.reload}>
              다시 불러오기
            </Button>
          }
        >
          {errorMessage(submission.error)}
        </EmptyState>
      </Container>
    ) : (
      <Loading className="flex-1" />
    );
  }

  const s = submission.data;
  const mine = Boolean(user) && s.author === user.username;
  const problem = problems.data?.find((p) => p.id === s.problemId) ?? null;
  const problemTitle = problem?.title ?? (problems.data ? '목록에 없는 문제' : '');

  const retry = () => {
    if (s.answer) {
      saveDraft(s.problemId, s.answer);
      toast('답안 칸에 이 스크립트를 넣어 뒀어요');
    }
    navigate(`/problem/${s.problemId}`);
  };

  return (
    <Container className="pb-20 pt-10">
      <div className="mx-auto max-w-3xl">
        <nav aria-label="위치" className="flex items-center gap-2 font-mono text-[13px] text-mute">
          <Link to="/submissions" className="hover:text-ink">
            submissions
          </Link>
          <span aria-hidden>/</span>
          <span aria-current="page">#{s.id}</span>
        </nav>

        <header className="mt-8 flex items-center gap-7">
          <div className="hidden shrink-0 flex-col items-center sm:flex">
            <Ascii art={s.correct ? 'done' : 'error'} />
            <div aria-hidden className="mt-2 h-px w-16 bg-ink" />
          </div>
          <div className="min-w-0">
            <h1 className={s.correct ? 'text-[28px] font-bold leading-tight text-moss' : 'text-[28px] font-bold leading-tight text-coral'}>
              {s.correct ? '정답이에요' : '틀렸어요'}
            </h1>
            <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1">
              <Link to={`/problem/${s.problemId}`} className="text-[16px] font-medium text-ink hover:underline">
                <span className="font-mono text-[14px] font-normal text-mute">#{problemNumber(s.problemId)}</span> {problemTitle}
              </Link>
              {problem && <DifficultyTag level={problem.level} />}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] text-mute">
              <Avatar name={s.author} size="sm" />
              <span className="text-ink-2">{s.author}</span>
              {mine && <Tag tone="outline">나</Tag>}
              <span aria-hidden>·</span>
              <span>{formatDate(s.createdAt, 'yyyy.MM.dd HH:mm')}</span>
              <span aria-hidden>·</span>
              <SubmittedAt value={s.createdAt} />
            </div>
          </div>
        </header>

        <section aria-label="제출한 답안" className="mt-10">
          {s.answer !== null && s.answer !== undefined ? (
            <ScriptBlock script={s.answer} />
          ) : (
            <div className="flex items-center gap-3 rounded-md bg-paper px-5 py-5 text-[14px] text-ink-2">
              <PiLockSimple aria-hidden className="size-5 shrink-0 text-mute" />
              제출한 사람만 답안을 볼 수 있어요.
            </div>
          )}
          {mine && !s.correct && (
            <p className="mt-3 text-[13px] leading-6 text-mute">
              채점은 깨끗한 새 환경에서 이 스크립트만 처음부터 실행해요. 필요한 파일을 만들고 옮기는 명령어까지 다 들어 있는지 확인해 보세요.
            </p>
          )}
        </section>

        <div className="mt-10 flex flex-wrap gap-2">
          {mine && !s.correct && (
            <Button variant="lime" onClick={retry}>
              다시 풀기
            </Button>
          )}
          <Button variant={mine && !s.correct ? 'outline' : 'solid'} to={`/problem/${s.problemId}`}>
            문제로 가기
          </Button>
          <Button variant="ghost" to={mine ? `/problem/${s.problemId}/my-submissions` : `/problem/${s.problemId}/submissions`}>
            {mine ? '이 문제의 내 제출 보기' : '이 문제의 제출 현황 보기'}
          </Button>
        </div>
      </div>
    </Container>
  );
}
