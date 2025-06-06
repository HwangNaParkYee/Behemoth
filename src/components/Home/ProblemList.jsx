const ProblemList = () => {
    const problems = [
      { title: "새로운 글", items: ["@user1 문제 관련 질문", "@user2 코드 질문",] },
      { title: "추가된 문제", items: ["1003번 파일 이동 및 수정", "2013번 디렉토리 생성", "2022번 비밀번호 찾기"] },
      { title: "어려운 문제", items: ["3367번 성적을 찾아내기", "3518번 Data.txt", "2009번 Pinball"] },
      { title: "주간 문제", items: ["2557번 Hello World", "1000번 A+B", "1001번 A-B"] },
    ];
  
    return (
      <section className="py-12 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-6">
          {problems.map((category, index) => (
            <div key={index} className="bg-white p-4 shadow-md rounded-lg border border-gray-200">
              <h3 className="text-lg font-semibold mb-3">{category.title}</h3>
              <ul className="text-sm text-gray-600">
                {category.items.map((item, i) => (
                  <li key={i} className="border-b border-gray-100 py-1">{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    );
  };
  
  export default ProblemList;
  