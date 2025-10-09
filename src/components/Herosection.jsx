import FeaturesSection from "../components/FeaturesSection.jsx";
import Herosection from "../components/Herosection.jsx";
import Navbar from "..components/Navbar.jsx";

function Home() {
  return (
    <div>
      <Navbar />
      <Herosection />
      <FeaturesSection />
    </div>
  );
}