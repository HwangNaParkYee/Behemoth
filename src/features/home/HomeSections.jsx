import { Link } from 'react-router-dom';
import { PiArrowRight } from 'react-icons/pi';
import Container from '../../components/layout/Container';
import Avatar from '../../components/ui/Avatar';
import Button from '../../components/ui/Button';
import Tag from '../../components/ui/Tag';
import { cx } from '../../lib/cx';
import { formatNumber, problemNumber, timeAgo } from '../../lib/format';
import ProblemCard from '../problems/ProblemCard';
import Playground from './Playground';

function SectionHead({ title, children, to, linkLabel }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <h2 className="font-display text-[40px] leading-none tracking-[-0.025em] text-ink sm:text-[44px]">
          {title}
          <span className="text-lime">.</span>
        </h2>
        {children && <p className="mt-3 text-[15px] text-ink-2">{children}</p>}
      </div>
      {to && (
        <Link to={to} className="group flex items-center gap-1 text-sm text-ink-2 hover:text-ink">
          {linkLabel}
          <PiArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      )}
    </div>
  );
}

export function Hero({ authenticated, counts }) {
  return (
    <section className="border-b border-line bg-paper">
      <Container className="grid gap-16 pb-16 pt-14 md:grid-cols-[1fr_1.05fr] md:items-end md:gap-12 md:pb-20 md:pt-20">
        <div>
          <h1 className="font-display text-[104px] leading-[0.85] tracking-[-0.04em] text-ink sm:text-[132px]">
            Type<span className="text-lime">.</span>
          </h1>
          <p className="mt-8 max-w-md text-[17px] leading-8 text-ink-2">
            마우스 대신 키보드로 배워요.
            <br />
            문제를 열면 브라우저 안에 리눅스 셸이 열리고, 내가 쓴 명령어를 서버가 직접 채점해요.
          </p>
          <div className="mt-8 flex flex-wrap gap-2">
            <Button size="lg" to="/problems">
              문제 풀러 가기
            </Button>
            {authenticated ? (
              <Button size="lg" variant="outline" to="/mypage">
                내 기록 보기
              </Button>
            ) : (
              <Button size="lg" variant="outline" to="/signup">
                회원가입
              </Button>
            )}
          </div>
          {counts && (
            <p className="mt-8 font-mono text-[13px] text-mute">
              문제 {formatNumber(counts.problems)}개 · 제출 {formatNumber(counts.submissions)}번 · 정답 {formatNumber(counts.correct)}번
            </p>
          )}
        </div>
        <Playground className="mt-10 md:mt-0" />
      </Container>
    </section>
  );
}

export function Discover({ problems }) {
  if (!problems?.length) return null;
  return (
    <section>
      <Container className="pt-20">
        <SectionHead title="Discover" to="/problems" linkLabel="전체 문제 보기">
          북마크가 많이 쌓인 문제부터 골라 봤어요.
        </SectionHead>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {problems.map((problem) => (
            <ProblemCard key={problem.id} problem={problem} to={`/problem/${problem.id}`} />
          ))}
        </div>
      </Container>
    </section>
  );
}

export function Activity({ popular, recent, titleOf }) {
  if (!popular?.length && !recent?.length) return null;
  return (
    <section>
      <Container className="grid gap-16 pt-24 md:grid-cols-2 md:gap-12">
        <div>
          <h2 className="text-[20px] font-bold text-ink">요즘 많이 푸는 문제</h2>
          <p className="mt-1.5 text-sm text-mute">최근 30일 동안 제출이 많았던 순서예요.</p>
          <ol className="mt-6 space-y-2">
            {popular.map((item, i) => (
              <li key={item.id}>
                <Link to={`/problem/${item.id}`} className="flex items-center gap-4 rounded-md bg-oat px-4 py-3.5 transition-colors hover:bg-paper">
                  <span className="w-4 font-mono text-[15px] font-medium text-moss">{i + 1}</span>
                  <span className="min-w-0 flex-1 truncate text-[15px] text-ink">{titleOf(item.id)}</span>
                  <span className="shrink-0 font-mono text-[12px] text-mute">제출 {item.count}</span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
        <div>
          <div className="flex items-baseline justify-between">
            <h2 className="text-[20px] font-bold text-ink">방금 들어온 제출</h2>
            <Link to="/submissions" className="text-sm text-ink-2 hover:text-ink">
              제출 현황
            </Link>
          </div>
          <p className="mt-1.5 text-sm text-mute">다른 사람들이 지금 풀고 있는 문제예요.</p>
          <ul className="mt-6">
            {recent.map((review) => (
              <li key={review.id} className="flex items-center gap-3 border-b border-line py-3.5">
                <Avatar name={review.author} size="sm" />
                <p className="min-w-0 flex-1 truncate text-[14px] text-ink-2">
                  <span className="font-medium text-ink">{review.author}</span> 님이{' '}
                  <Link to={`/problem/${review.problemId}`} className="hover:text-ink hover:underline">
                    <span className="font-mono text-[13px] text-mute">#{problemNumber(review.problemId)}</span> {titleOf(review.problemId)}
                  </Link>
                </p>
                <Tag tone={review.correct ? 'moss' : 'coral'}>{review.correct ? '정답' : '오답'}</Tag>
                <time className="w-16 shrink-0 text-right text-[12px] text-faint">{timeAgo(review.createdAt)}</time>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}

export function CreateBanner() {
  return (
    <section>
      <Container className="py-24">
        <div className="grid items-center gap-10 overflow-hidden rounded-md bg-card-sky px-8 py-10 sm:px-12 md:grid-cols-[1fr_auto]">
          <div>
            <h2 className="text-[24px] font-bold leading-snug text-ink">연습하고 싶은 상황이 따로 있나요?</h2>
            <p className="mt-3 max-w-lg text-[15px] leading-7 text-ink/75">
              한두 문장으로 적어 주면 문제와 실습 환경, 채점 스크립트까지 준비해 둘게요. 공개하기 전에 내용을 먼저 확인할 수 있어요.
            </p>
            <Button className="mt-6" to="/problem-create">
              문제 만들기
            </Button>
          </div>
          <div className={cx('hidden w-72 rotate-2 rounded-md bg-white p-5 md:block')}>
            <p className="font-mono text-[11px] text-mute">초안 · 보통</p>
            <p className="mt-3 font-serif text-[15px] leading-7 text-ink">
              /var/log/app 아래에서 7일 넘게 지난 로그만 골라 하나로 압축해 주세요. 원본은 지워도 돼요.
            </p>
            <p className="mt-5 text-[12px] text-mute">오래된 로그 정리하기</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
