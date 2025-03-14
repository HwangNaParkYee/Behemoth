const TechStack = () => {
    const stacks = [
      { name: "React", img: "/images/tech/react.png" },
      { name: "Spring Boot", img: "/images/tech/springboot.png" },
      { name: "Docker", img: "/images/tech/docker.png" },
      { name: "MySQL", img: "/images/tech/mysql.png" },
    ];
  
    return (
      <section className="py-12 bg-gray-100 text-center">
        <h2 className="text-3xl font-bold mb-6">Tech Stack</h2>
        <div className="flex flex-wrap justify-center gap-12">
          {stacks.map((stack, index) => (
            <div key={index} className="flex flex-col items-center">
              <img src={stack.img} alt={stack.name} className="w-20 h-20 object-contain" />
              <p className="text-lg font-semibold mt-3">{stack.name}</p>
            </div>
          ))}
        </div>
      </section>
    );
  };
  
  export default TechStack;
  