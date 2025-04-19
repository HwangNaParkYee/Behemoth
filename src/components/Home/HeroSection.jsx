const HeroSection = () => {
  return (
    <section className="bg-gray-100 py-16 px-6 text-center">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-800">
          Learn <span className="text-purple-600">Linux</span> the right way
          <br/>through <span className="text-blue-600">real commands</span>
        </h1>
        <p className="mt-4 text-gray-600">
          Master the CLI with hands-on challenges that mirror real-world tasks.  
          Build practical skills, not just theoretical knowledge.
        </p>
        <button className="mt-6 px-6 py-3 bg-blue-600 text-white rounded-md shadow-md hover:bg-blue-700 transition">
          Start Practicing Now
        </button>
      </div>
    </section>
  );
};

export default HeroSection;
