import Wordmark from '../ui/Wordmark';
import Container from './Container';

const people = [
  { name: '유진영', github: 'Yithian01', role: 'Backend' },
  { name: '황성윤', github: 'KII1ua', role: 'Backend' },
  { name: '박준범', github: 'ttotto0421', role: 'Frontend' },
];

export default function Footer() {
  return (
    <footer className="border-t border-line bg-white">
      <Container className="flex flex-col gap-10 py-12 sm:flex-row sm:justify-between">
        <div>
          <Wordmark className="text-[22px]" />
          <p className="mt-3 text-[13px] leading-6 text-mute">
            리눅스 명령어를 브라우저 터미널에서 직접 연습하는 곳.
            <br />
            설치할 것 없이 문제를 열면 바로 셸이 준비돼요.
          </p>
        </div>
        <div className="flex gap-14 text-[13px]">
          <div>
            <p className="mb-3 font-medium text-ink">만든 사람</p>
            <ul className="space-y-2 text-mute">
              {people.map((p) => (
                <li key={p.github}>
                  <a href={`https://github.com/${p.github}`} target="_blank" rel="noreferrer" className="hover:text-ink">
                    {p.name}
                  </a>
                  <span className="ml-2 text-faint">{p.role}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-3 font-medium text-ink">코드</p>
            <ul className="space-y-2 text-mute">
              <li>
                <a href="https://github.com/HwangNaParkYee/Behemoth" target="_blank" rel="noreferrer" className="hover:text-ink">
                  프론트엔드
                </a>
              </li>
              <li>
                <a href="https://github.com/HwangNaParkYee/leviathan" target="_blank" rel="noreferrer" className="hover:text-ink">
                  백엔드
                </a>
              </li>
            </ul>
          </div>
        </div>
      </Container>
      <Container>
        <p className="border-t border-line py-5 font-mono text-[12px] text-faint">© 2025 PASSIONE</p>
      </Container>
    </footer>
  );
}
