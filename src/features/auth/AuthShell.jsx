import Container from '../../components/layout/Container';
import Wordmark from '../../components/ui/Wordmark';

export default function AuthShell({ title, description, children }) {
  return (
    <Container className="grid grid-cols-1 flex-1 gap-10 py-10 md:grid-cols-[1fr_minmax(0,420px)] md:items-stretch md:py-16">
      <aside className="hidden flex-col justify-between rounded-md bg-paper p-10 md:flex">
        <div>
          <p className="text-[22px] font-semibold leading-[1.5] text-ink">
            리눅스 명령어를
            <br />
            손으로 익히는 곳
          </p>
          <Wordmark className="mt-5 inline-block text-[52px]" />
        </div>
        <pre aria-hidden className="font-mono text-[15px] leading-[1.15] text-ink">
          {'      (\\_/)\n      ( ._.)\n      / >  \n'}
          <span className="text-ink-2">guest@quest:~$ </span>
          <span className="inline-block h-4 w-2 translate-y-0.5 bg-lime" />
        </pre>
      </aside>
      <section className="flex flex-col justify-center">
        <h1 className="text-[26px] font-bold tracking-[-0.01em] text-ink">{title}</h1>
        {description && <p className="mt-2 text-[15px] leading-6 text-mute">{description}</p>}
        <div className="mt-8">{children}</div>
      </section>
    </Container>
  );
}
