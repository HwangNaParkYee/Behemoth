import { useId, useRef, useState } from 'react';
import { errorMessage } from '../../api';
import { Button, Chip, TextArea } from '../../components/ui';
import { cx } from '../../lib/cx';
import { LEVELS } from '../../lib/difficulty';
import { PROMPT_LIMIT } from '../../lib/limits';
import { EXAMPLES } from './content';

function Counter({ length }) {
  return (
    <span className={cx('font-mono text-[12px] tabular-nums', length >= PROMPT_LIMIT ? 'text-coral' : 'text-mute')}>
      <span className="sr-only">글자 수 </span>
      {length}/{PROMPT_LIMIT}
    </span>
  );
}

export default function PromptForm({ prompt, level, onPromptChange, onLevelChange, onSubmit, autoFocus = false }) {
  const levelId = useId();
  const levelsRef = useRef(null);
  const promptRef = useRef(null);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  // 예시로 덮어쓰기 전에 쓰던 내용. 되돌리기용이다.
  const [replaced, setReplaced] = useState(null);

  const fillExample = (text) => {
    const wasOwn = prompt.trim() && !EXAMPLES.some((example) => example.text === prompt);
    setReplaced(wasOwn ? prompt : null);
    setErrors((prev) => ({ ...prev, prompt: undefined }));
    onPromptChange(text);
  };

  const submit = async (e) => {
    e.preventDefault();
    const text = prompt.trim();
    const next = {};
    if (!level) next.level = '난이도를 골라 주세요.';
    if (!text) next.prompt = '연습하고 싶은 걸 한두 줄이라도 적어 주세요.';
    else if (text.length > PROMPT_LIMIT) next.prompt = `${PROMPT_LIMIT}자까지 적을 수 있어요.`;
    setErrors(next);
    if (next.level) levelsRef.current?.querySelector('button')?.focus();
    else if (next.prompt) promptRef.current?.focus();
    if (next.level || next.prompt) return;

    setSubmitting(true);
    try {
      await onSubmit(text, level);
    } catch (err) {
      if (err?.code === 'P-40007') setErrors({ level: errorMessage(err) });
      else if (err?.code === 'P-40004') setErrors({ prompt: errorMessage(err) });
      else setErrors({ form: errorMessage(err) });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={submit} noValidate>
      <fieldset aria-describedby={errors.level ? `${levelId}-msg` : undefined}>
        <legend className="mb-3 text-[13px] font-medium text-ink-2">난이도</legend>
        <div ref={levelsRef} className="flex flex-wrap gap-2">
          {LEVELS.map((item) => (
            <Chip
              key={item.level}
              selected={level === item.level}
              onClick={() => {
                onLevelChange(item.level);
                setErrors((prev) => ({ ...prev, level: undefined }));
              }}
            >
              {item.label}
            </Chip>
          ))}
        </div>
        {errors.level && (
          <p id={`${levelId}-msg`} className="mt-2 text-[13px] text-coral">
            {errors.level}
          </p>
        )}
      </fieldset>

      <TextArea
        ref={promptRef}
        className="mt-9"
        label="연습하고 싶은 것"
        trailing={<Counter length={prompt.length} />}
        value={prompt}
        onChange={(e) => {
          setReplaced(null);
          setErrors((prev) => ({ ...prev, prompt: undefined }));
          onPromptChange(e.target.value);
        }}
        maxLength={PROMPT_LIMIT}
        rows={7}
        autoFocus={autoFocus}
        placeholder="예) 하루치 접속 로그에서 404가 난 요청만 골라 경로별로 세어 보는 문제"
        hint="어떤 상황인지, 무엇을 해내면 끝나는지 적어 주세요. 써 보고 싶은 명령어가 있으면 같이 적어도 돼요."
        error={errors.prompt}
      />

      <div className="mt-5">
        <p className="text-[12px] text-mute">예시로 채우기</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {EXAMPLES.map((example) => (
            <Button key={example.label} variant="outline" size="sm" pill onClick={() => fillExample(example.text)}>
              {example.label}
            </Button>
          ))}
        </div>
        <div aria-live="polite">
          {replaced !== null && (
            <p className="mt-2.5 text-[13px] text-mute">
              쓰던 내용을 예시로 바꿨어요.{' '}
              <button
                type="button"
                onClick={() => {
                  onPromptChange(replaced);
                  setReplaced(null);
                }}
                className="font-medium text-ink underline decoration-edge underline-offset-4 hover:decoration-ink"
              >
                되돌리기
              </button>
            </p>
          )}
        </div>
      </div>

      <div className="mt-10 border-t border-line pt-6">
        <p className="text-[13px] leading-6 text-mute">
          지문은 AI 모델이 써요. 서버가 숨겨 둔 풀이로 한 번 풀어 보고, 채점이 맞게 되는지 확인한 다음에 보여 줘요.
        </p>
        {errors.form && (
          <p role="alert" className="mt-3 text-[13px] text-coral">
            {errors.form}
          </p>
        )}
        <Button type="submit" size="lg" loading={submitting} className="mt-5">
          초안 만들기
        </Button>
      </div>
    </form>
  );
}
