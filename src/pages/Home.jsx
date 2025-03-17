import Header from "../components/PublicComponents/Header";
import HeroSection from "../components/Home/HeroSection";
import TerminalInput from "../components/Home/TerminalInput";
import CategoryButtons from "../components/Home/CategoryButtons";
import ProblemList from "../components/Home/ProblemList";
import TechStack from "../components/Home/TechStack";
import Footer from "../components/PublicComponents/Footer";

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
