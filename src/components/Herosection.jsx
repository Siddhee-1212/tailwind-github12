import FeaturesSection from "../components/FeaturesSection.jsx";
import Herosection from "../components/Herosection.jsx";
import Navbar from "..components/Navbar.jsx";
import ReviewsSection from "../components/ReviewsSection.jsx";

function Home() {
  return (
    <div>
      <Navbar />
      <Herosection />
      <FeaturesSection />
      <ReviewsSection />    </div>
  );
}