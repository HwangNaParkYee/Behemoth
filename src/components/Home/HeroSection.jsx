const HeroSection = () => {
    return (
      <section className="bg-gray-100 py-16 px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold text-gray-800">
            Great <span className="text-purple-600">Product</span> is built by{" "}
            <span className="text-blue-600">great teams</span>
          </h1>
          <p className="mt-4 text-gray-600">
            We help build and manage a team of world-class developers to bring
            your vision to life.
          </p>
          <button className="mt-6 px-6 py-3 bg-blue-600 text-white rounded-md shadow-md hover:bg-blue-700 transition">
            Let's get started!
          </button>
        </div>
      </section>
    );
  };
  
  export default HeroSection;
  