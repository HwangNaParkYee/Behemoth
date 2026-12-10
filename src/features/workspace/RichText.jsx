import { cx } from '../../lib/cx';

// 지문과 힌트는 일반 텍스트지만 `명령어`나 ``` 블록이 섞여 오기도 한다. 그 두 가지만 코드로 보여 준다.
function splitBlocks(text) {
  const parts = [];
  const fence = /```[^\n`]*\n?([\s\S]*?)```/g;
  let last = 0;
  let match;
  while ((match = fence.exec(text))) {
    if (match.index > last) parts.push({ type: 'text', value: text.slice(last, match.index) });
    parts.push({ type: 'code', value: match[1].replace(/\n+$/, '') });
    last = fence.lastIndex;
  }
  if (last < text.length) parts.push({ type: 'text', value: text.slice(last) });
  return parts;
}

function Inline({ text, codeClassName }) {
  return text.split(/(`[^`\n]+`)/g).map((piece, i) =>
    piece.length > 2 && piece.startsWith('`') && piece.endsWith('`') ? (
      <code key={i} className={cx('rounded-sm px-1 py-px font-mono text-[0.86em]', codeClassName)}>
        {piece.slice(1, -1)}
      </code>
    ) : (
      piece
    ),
  );
}

export default function RichText({ text, className, codeClassName = 'bg-current/10', blockClassName = 'bg-current/10' }) {
  const blocks = splitBlocks(text.trim());
  return (
    <div className={cx('space-y-4', className)}>
      {blocks.map((block, i) =>
        block.type === 'code' ? (
          <pre key={i} className={cx('overflow-x-auto rounded-md px-4 py-3 font-mono text-[13px] leading-6', blockClassName)}>
            {block.value}
          </pre>
        ) : (
          block.value
            .trim()
            .split(/\n{2,}/)
            .filter(Boolean)
            .map((paragraph, j) => (
              <p key={`${i}-${j}`} className="whitespace-pre-line">
                <Inline text={paragraph} codeClassName={codeClassName} />
              </p>
            ))
        ),
      )}
    </div>
  );
}
