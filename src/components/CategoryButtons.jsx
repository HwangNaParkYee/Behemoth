const CategoryButtons = () => {
    const categories = [
      { name: "프로젝트 1", color: "bg-red-500" },
      { name: "프로젝트 2", color: "bg-blue-500" },
      { name: "프로젝트 3", color: "bg-green-500" },
      { name: "프로젝트 4", color: "bg-purple-500" },
    ];
  
    return (
      <div className="flex justify-center space-x-4 my-8">
        {categories.map((category, index) => (
          <button
            key={index}
            className={`text-white px-6 py-3 rounded-lg shadow-md hover:opacity-80 transition ${category.color}`}
          >
            {category.name}
          </button>
        ))}
      </div>
    );
  };
  
  export default CategoryButtons;
  