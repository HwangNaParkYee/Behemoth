import { useLogout } from '../../auth/useLogout';
import { Spinner } from '../../components/ui';

export default function AccountSection({ username, className }) {
  const { logout, pending: leaving } = useLogout();

  return (
    <section aria-labelledby="account-heading" className={className}>
      <h2 id="account-heading" className="text-[18px] font-semibold text-ink">
        계정
      </h2>
      <ul className="mt-4 border-t border-line text-[15px]">
        <li className="flex items-center justify-between gap-4 border-b border-line py-4">
          <span className="text-ink-2">아이디</span>
          <span className="truncate font-mono text-[14px] text-ink">{username}</span>
        </li>
        <li className="border-b border-line">
          <button
            type="button"
            onClick={logout}
            disabled={leaving}
            className="flex w-full items-center justify-between py-4 text-left text-coral transition-colors hover:bg-paper/60 disabled:cursor-default"
          >
            로그아웃
            {leaving && <Spinner className="text-mute" label="로그아웃하는 중" />}
          </button>
        </li>
      </ul>
      <p className="mt-4 text-[13px] leading-5 text-mute">비밀번호 변경과 회원 탈퇴는 아직 없어요. 필요하면 운영진에게 알려 주세요.</p>
    </section>
  );
}
