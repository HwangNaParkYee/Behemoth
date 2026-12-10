import { useEffect, useRef, useState } from 'react';
import { PiArrowLineDown } from 'react-icons/pi';
import { errorMessage, problemsApi } from '../../api';
import { Ascii, Button, ConfirmDialog, TextArea, toast } from '../../components/ui';
import { cx } from '../../lib/cx';
import { TEXT_LIMIT } from '../../lib/limits';
import { scriptFromRuns } from './commands';
import { seconds, useNow } from './useNow';

const PLACEHOLDER = '# 한 줄에 명령어 하나씩 적어 주세요\nmkdir -p ~/backup\ncp ~/logs/*.log ~/backup/';

function Result({ result, problemId, nextProblem }) {
  if (result.kind === 'correct') {
    return (
      <div role="status" className="mt-4 flex items-center gap-6 rounded-md bg-paper px-5 py-4">
        <Ascii art="done" className="hidden shrink-0 sm:block" />
        <div className="min-w-0 flex-1">
          <p className="text-[16px] font-semibold text-ink">정답이에요</p>
          <p className="mt-1 text-[13px] text-mute">채점에 {result.seconds}초 걸렸어요. 제출 기록에도 남겨 뒀어요.</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {nextProblem && (
              <Button size="sm" to={`/problem/${nextProblem.id}`}>
                다음 문제 풀기
              </Button>
            )}
            <Button size="sm" variant="outline" to={`/problem/${problemId}/my-submissions`}>
              내 제출 보기
            </Button>
          </div>
        </div>
      </div>
    );
  }
  if (result.kind === 'wrong') {
    return (
      <div role="status" className="mt-4 rounded-md bg-coral/10 px-5 py-4">
        <p className="text-[16px] font-semibold text-coral">틀렸어요</p>
        <p className="mt-1.5 text-[14px] leading-6 text-ink-2">
          채점은 깨끗한 새 환경에서 이 스크립트만 처음부터 실행해요. 터미널에서 미리 만든 파일이나 옮겨 둔 위치는 없는 상태라, 필요한 명령어가 스크립트에 다
          들어 있는지 확인해 보세요.
        </p>
      </div>
    );
  }
  return (
    <div role="alert" className="mt-4 rounded-md bg-coral/10 px-5 py-4">
      <p className="text-[14px] font-medium text-coral">제출하지 못했어요</p>
      <p className="mt-1 text-[14px] leading-6 text-ink-2">{result.message}</p>
    </div>
  );
}

export default function SubmitPanel({ problemId, script, onScriptChange, runs, nextProblem, onGraded, className }) {
  const [grading, setGrading] = useState(false);
  const [startedAt, setStartedAt] = useState(0);
  const [result, setResult] = useState(null);
  const [replacement, setReplacement] = useState(null);
  const gradingRef = useRef(false);
  const resultRef = useRef(null);
  const now = useNow(grading);
  const over = script.length > TEXT_LIMIT;

  // 결과가 칸 아래로 밀려 안 보일 수 있어서, 나오면 보이는 곳까지 스크롤한다.
  useEffect(() => {
    if (result) resultRef.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }, [result]);

  const loadRuns = () => {
    const next = scriptFromRuns(runs);
    if (!next) {
      toast(runs.length ? '담을 명령어가 없어요. ls, cat처럼 보기만 하는 명령어는 빼고 모아요.' : '아직 터미널에서 성공한 명령어가 없어요.');
      return;
    }
    if (script.trim() && script.trim() !== next) {
      setReplacement(next);
      return;
    }
    onScriptChange(next);
  };

  const submit = async () => {
    const answer = script.trim();
    if (!answer || gradingRef.current) return;
    gradingRef.current = true;
    const begin = Date.now();
    setStartedAt(begin);
    setGrading(true);
    setResult(null);
    try {
      const correct = await problemsApi.submit(problemId, answer);
      problemsApi.invalidateList();
      setResult({ kind: correct ? 'correct' : 'wrong', seconds: Math.max(1, seconds(Date.now() - begin)) });
      onGraded?.(correct);
    } catch (err) {
      const tooLong = err?.code === 'FAIL-500' && answer.length > TEXT_LIMIT;
      setResult({
        kind: 'error',
        message: tooLong ? `채점은 끝났지만 답안이 ${TEXT_LIMIT}자를 넘어서 기록하지 못했어요. 줄여서 다시 제출해 주세요.` : errorMessage(err),
      });
    } finally {
      gradingRef.current = false;
      setGrading(false);
    }
  };

  return (
    <section aria-label="답안 제출" className={className}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          submit();
        }}
      >
        <TextArea
          label="답안 스크립트"
          trailing={
            <span className={cx('font-mono text-[12px]', over ? 'text-coral' : 'text-mute')}>
              {script.length} / {TEXT_LIMIT}
            </span>
          }
          value={script}
          onChange={(e) => onScriptChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
              e.preventDefault();
              submit();
            }
          }}
          rows={Math.min(8, Math.max(3, script.split('\n').length + 1))}
          placeholder={PLACEHOLDER}
          spellCheck={false}
          autoCapitalize="off"
          autoComplete="off"
          autoCorrect="off"
          mono
          hint="채점은 깨끗한 새 환경에서 이 스크립트만 처음부터 실행해요."
          error={over ? `${TEXT_LIMIT}자를 넘었어요. 서버가 ${TEXT_LIMIT}자까지만 저장해서 채점 뒤에 실패할 수 있어요.` : undefined}
        />
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <Button variant="outline" size="sm" onClick={loadRuns} disabled={grading}>
            <PiArrowLineDown aria-hidden className="size-4" />
            성공한 명령어 불러오기
          </Button>
          <Button type="submit" variant="lime" loading={grading} disabled={!script.trim()} title="Ctrl+Enter로도 제출할 수 있어요">
            {grading ? `채점 중 · ${seconds(now - startedAt)}초` : '제출하기'}
          </Button>
        </div>
      </form>

      {grading && <p className="mt-3 text-[13px] leading-6 text-mute">새 환경을 만들어 스크립트를 돌리는 중이에요. 보통 10초 안팎이고, 길면 30초쯤 걸려요.</p>}
      {!grading && result && (
        <div ref={resultRef} className="scroll-mb-4">
          <Result result={result} problemId={problemId} nextProblem={nextProblem} />
        </div>
      )}

      <ConfirmDialog
        open={replacement !== null}
        onClose={() => setReplacement(null)}
        onConfirm={() => {
          onScriptChange(replacement);
          setReplacement(null);
        }}
        title="적어 둔 답안을 바꿀까요?"
        confirmLabel="바꾸기"
      >
        지금 적힌 답안 대신 터미널에서 성공한 명령어 {replacement?.split('\n').length}줄을 넣어요.
      </ConfirmDialog>
    </section>
  );
}
