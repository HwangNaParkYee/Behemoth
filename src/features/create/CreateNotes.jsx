import { Link } from 'react-router-dom';

export default function CreateNotes() {
  return (
    <aside aria-labelledby="create-notes-heading" className="lg:pt-1">
      <h2 id="create-notes-heading" className="text-[14px] font-semibold text-ink">
        알아 두기
      </h2>
      <ul className="mt-3 border-t border-line text-[13px] leading-6 text-ink-2">
        <li className="border-b border-line py-3">한 번에 하나씩 만들 수 있어요. 새로 요청하면 등록하지 않은 초안은 사라져요.</li>
        <li className="border-b border-line py-3">초안은 등록하기 전까지 나만 볼 수 있고, 24시간이 지나면 사라져요.</li>
        <li className="border-b border-line py-3">등록한 문제는 문제 목록에 바로 올라가 누구나 풀 수 있어요.</li>
        <li className="border-b border-line py-3">
          만든 문제는{' '}
          <Link to="/mypage?tab=created" className="font-medium text-ink underline decoration-edge underline-offset-4 hover:decoration-ink">
            마이페이지
          </Link>
          에서 모아 볼 수 있어요.
        </li>
      </ul>
    </aside>
  );
}
