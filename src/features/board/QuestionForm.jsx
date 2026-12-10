import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, ConfirmDialog, TextArea, TextField } from '../../components/ui';
import { isTooLong, saveErrorMessage, TOO_LONG_HINT } from './board';
import CharCount from './CharCount';
import ProblemPicker from './ProblemPicker';
import { useProblemIndex } from '../problems/useProblemIndex';

const toValues = (initial) => ({
  problemId: initial?.problemId ?? null,
  title: initial?.title ?? '',
  content: initial?.content ?? '',
  code: initial?.code ?? '',
});

// 앞쪽 빈 줄과 끝 공백만 지운다. 첫 줄 들여쓰기는 명령어의 일부일 수 있다.
const tidyCode = (code) => code.replace(/^(?:[ \t]*\n)+/, '').trimEnd();

export default function QuestionForm({ initial, problemLocked = false, submitLabel, cancelTo, onSubmit }) {
  const navigate = useNavigate();
  const { problems, byId, loading: problemsLoading, error: problemsError, reload: reloadProblems } = useProblemIndex();
  const [start] = useState(() => toValues(initial));
  const [values, setValues] = useState(start);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState('');
  const [leaving, setLeaving] = useState(false);
  const problemRef = useRef(null);
  const titleRef = useRef(null);
  const contentRef = useRef(null);

  const dirty = ['problemId', 'title', 'content', 'code'].some((key) => values[key] !== start[key]);

  useEffect(() => {
    if (!dirty || saving) return undefined;
    const warn = (e) => {
      e.preventDefault();
      e.returnValue = '';
    };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [dirty, saving]);

  const set = (key) => (value) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const validate = () => {
    const next = {};
    // 문제 목록을 못 불러왔을 때는 주소로 받은 번호를 믿고 서버에 맡긴다.
    const problemOk = problemLocked || (problems ? byId.has(values.problemId) : values.problemId != null);
    if (!problemOk) next.problemId = '어떤 문제에 대한 질문인지 골라 주세요.';
    if (!values.title.trim()) next.title = '제목을 적어 주세요.';
    if (!values.content.trim()) next.content = '내용을 적어 주세요.';
    return next;
  };

  // 폼은 지나가는 단계라서, 뒤로 가기를 눌렀을 때 다시 폼이 열리지 않게 기록을 바꿔 끼운다.
  const leave = () => navigate(cancelTo, { replace: true });
  const cancel = () => (dirty ? setLeaving(true) : leave());

  const submit = async (e) => {
    e.preventDefault();
    if (saving) return;
    const next = validate();
    setErrors(next);
    if (next.problemId) return problemRef.current?.focus();
    if (next.title) return titleRef.current?.focus();
    if (next.content) return contentRef.current?.focus();

    const payload = { problemId: values.problemId, title: values.title.trim(), content: values.content.trim(), code: tidyCode(values.code) };
    // 바뀐 게 없는데 저장하면 서버의 수정 시각만 갱신돼 목록 순서가 바뀐다.
    const unchanged = payload.title === start.title.trim() && payload.content === start.content.trim() && payload.code === tidyCode(start.code);
    if (problemLocked && unchanged) return leave();

    setSaving(true);
    setSaveError('');
    try {
      await onSubmit(payload);
    } catch (err) {
      setSaveError(saveErrorMessage(err, { 제목: values.title, 내용: values.content, '관련 명령어': values.code }));
      setSaving(false);
    }
  };

  return (
    <form onSubmit={submit} noValidate className="min-w-0">
      <div className="space-y-7">
        <ProblemPicker
          problems={problems}
          byId={byId}
          value={values.problemId}
          onChange={set('problemId')}
          locked={problemLocked}
          error={errors.problemId}
          loading={problemsLoading}
          loadError={problemsError}
          onRetry={reloadProblems}
          inputRef={problemRef}
        />
        <TextField
          ref={titleRef}
          label="제목"
          trailing={<CharCount value={values.title} />}
          placeholder="예) find -mtime +7이 며칠 전부터인지 헷갈려요"
          value={values.title}
          onChange={(e) => set('title')(e.target.value)}
          error={errors.title}
          hint={isTooLong(values.title) ? TOO_LONG_HINT : undefined}
        />
        <TextArea
          ref={contentRef}
          label="내용"
          rows={9}
          trailing={<CharCount value={values.content} />}
          placeholder="어디까지 해 봤고, 어디서 막혔는지 적어 주세요."
          value={values.content}
          onChange={(e) => set('content')(e.target.value)}
          error={errors.content}
          hint={isTooLong(values.content) ? TOO_LONG_HINT : '에러 메시지는 자르지 말고 그대로 옮겨 주세요.'}
        />
        <TextArea
          label={
            <>
              관련 명령어 <span className="font-normal text-faint">선택</span>
            </>
          }
          rows={4}
          trailing={<CharCount value={values.code} />}
          placeholder={'grep -rn "ERROR" /var/log/app'}
          spellCheck={false}
          autoCapitalize="off"
          mono
          value={values.code}
          onChange={(e) => set('code')(e.target.value)}
          hint={isTooLong(values.code) ? TOO_LONG_HINT : '직접 친 명령어나 스크립트를 그대로 붙여 넣어 주세요.'}
        />
      </div>

      {saveError && (
        <p role="alert" className="mt-6 text-[14px] leading-6 text-coral">
          {saveError}
        </p>
      )}

      <div className="mt-8 flex items-center justify-end gap-2 border-t border-line pt-6">
        <Button variant="ghost" onClick={cancel} disabled={saving}>
          취소
        </Button>
        <Button type="submit" loading={saving}>
          {submitLabel}
        </Button>
      </div>

      <ConfirmDialog
        open={leaving}
        onClose={() => setLeaving(false)}
        onConfirm={leave}
        title="쓰던 내용을 버릴까요?"
        tone="danger"
        confirmLabel="버리고 나가기"
        cancelLabel="계속 쓰기"
      >
        지금 나가면 적은 내용이 사라져요.
      </ConfirmDialog>
    </form>
  );
}
