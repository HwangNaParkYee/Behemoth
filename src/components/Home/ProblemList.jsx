const ProblemList = () => {
    const problems = [
      { title: "새로운 글", items: ["@user1 문제 관련 질문", "@user2 코드 질문", "@user3 새로운 문제 추가"] },
      { title: "추가된 한국어 문제", items: ["33609번 열린 공간", "33610번 알바생", "33611번 꽃병 제작"] },
      { title: "추가된 영어 문제", items: ["33607번 Amusement Park Rides", "33608번 Wine Tasting", "33609번 Pinball"] },
      { title: "문제 순위", items: ["2557번 Hello World", "1000번 A+B", "1001번 A-B"] },
    ];
  
    return (
      <section className="py-12 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-6">
          {problems.map((category, index) => (
            <div key={index} className="bg-white p-4 shadow-md rounded-lg">
              <h3 className="text-lg font-semibold mb-3">{category.title}</h3>
              <ul className="text-sm text-gray-600">
                {category.items.map((item, i) => (
                  <li key={i} className="border-b py-1">{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    );
  };
  
  export default ProblemList;
  