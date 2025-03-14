import Header from "../components/Header";
import HeroSection from "../components/HeroSection";
import TerminalInput from "../components/TerminalInput";
import CategoryButtons from "../components/CategoryButtons";
import ProblemList from "../components/ProblemList";
import TechStack from "../components/TechStack";
import Footer from "../components/Footer";

const Home = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <HeroSection />
      <TerminalInput />
      <CategoryButtons />
      <ProblemList />
      <TechStack />
      <Footer />
    </div>
  );
};

export default Home;
