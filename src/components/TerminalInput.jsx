import { useState } from "react";

const TerminalInput = () => {
  const [command, setCommand] = useState("");
  const [output, setOutput] = useState([]);

  // 리눅스 명령어 실행 (일단 가짜 출력 데이터)
  const handleExecute = () => {
    if (command.trim() === "") return;

    let response;
    switch (command) {
      case "ls":
        response = "bin boot dev etc home lib media mnt opt root usr var";
        break;
      case "pwd":
        response = "/home/user";
        break;
      case "whoami":
        response = "user";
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

  return (
    <div className="bg-black text-green-500 font-mono p-4 rounded-lg w-full max-w-3xl mx-auto my-6">
      <div className="h-48 overflow-y-auto border-b border-gray-700 pb-2">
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
