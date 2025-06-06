import { useState, useEffect } from "react";

const TerminalInput = () => {
  const [command, setCommand] = useState("");
  const [output, setOutput] = useState([]);
  const [helloWorld, setHelloWorld] = useState(""); // Hello world 상태 추가
  const [nextMessage, setNextMessage] = useState(""); // 다음 메시지 상태 추가

  // 리눅스 명령어 실행 (일단 가짜 출력 데이터)
  const handleExecute = () => {
    if (command.trim() === "") return;

    let response;
    switch (command) {
      case "ls":
        response = "bin boot dev etc home lib media mnt opt root usr var      # <--- 하위 폴더";
        break;
      case "pwd":
        response = "/home/user   # <-- 당신의 현재 위치";
        break;
      case "whoami":
        response = "user       # <-- 사용자의 이름";
        break;
      case "clear":
        setOutput([]);
        setCommand("");
        return;
      default:
        response = `bash: ${command}: command not found`;
    }

    setOutput([...output, `$ ${command}`, response]);
    setCommand(""); // 입력창 비우기
  };

  // "Hello world :)" 글자 시간차로 나타내는 효과
  useEffect(() => {
    const text = "Heello world :)";
    let index = 0;

    const interval = setInterval(() => {
      setHelloWorld((prev) => prev + text[index]); // 기존의 값에 텍스트를 추가
      index += 1;

      if (index === text.length -1) {
        clearInterval(interval); // 글자가 다 나오면 인터벌 클리어
        // "Hello world :)"가 다 나오고 난 뒤, 두 번째 메시지를 출력
        setTimeout(() => {
          // 두 번째 메시지도 한 글자씩 출력
          const secondText = "  Please press ls, pwd, whoami, clear";
          let secondIndex = 0;

          const secondInterval = setInterval(() => {
            setNextMessage((prev) => prev + secondText[secondIndex]);
            secondIndex += 1;

            if (secondIndex === secondText.length -1) {
              clearInterval(secondInterval); // 두 번째 메시지가 다 나오면 인터벌 클리어
            }
          }, 150); // 150ms마다 한 글자씩 추가
        }, 500); // 500ms 후에 두 번째 메시지를 시작
      }
    }, 150); // 150ms마다 한 글자씩 추가

    return () => clearInterval(interval); // 클린업: 컴포넌트가 언마운트되면 interval을 클리어
  }, []);

  return (
    <div className="bg-black text-green-500 font-mono p-4 rounded-lg w-full max-w-3xl mx-auto my-6 shadow-lg border border-gray-800">
      {/* "Hello world :)" 글자 출력 */}
      <div className="text-lg mb-4">{helloWorld}</div>

      {/* 두 번째 메시지 출력 */}
      <div className="text-sm text-green-400 mb-4">{nextMessage}</div>

      <div className="h-80 overflow-y-auto border-b border-gray-700 pb-2">
        {output.map((line, index) => (
          <p key={index} className="text-sm">{line}</p>
        ))}
      </div>
      <div className="flex mt-2">
        <span className="text-sm text-green-400 mr-2">$</span>
        <input
          type="text"
          className="bg-black text-green-500 outline-none flex-1"
          value={command}
          onChange={(e) => setCommand(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleExecute()}
          autoFocus
        />
      </div>
    </div>
  );
};

export default TerminalInput;
