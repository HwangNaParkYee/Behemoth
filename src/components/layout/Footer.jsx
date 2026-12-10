import Wordmark from '../ui/Wordmark';
import Container from './Container';

export default function Footer() {
  return (
    <footer className="border-t border-line bg-white">
      <Container className="py-12">
        <Wordmark className="text-[22px]" />
        <p className="mt-3 text-[13px] leading-6 text-mute">
          리눅스 명령어를 브라우저 터미널에서 직접 연습하는 곳.
          <br />
          설치할 것 없이 문제를 열면 바로 셸이 준비돼요.
        </p>
      </Container>
      <Container>
        <p className="border-t border-line py-5 font-mono text-[12px] text-faint">© 2025 PASSIONE</p>
      </Container>
    </footer>
  );
}
