import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import FestivalDescSection from "./components/FestivalDescSection";
import SeaGreenSection from "./components/SeaGreenSection";
import PartnersSection from "./components/PartnersSection";
import ActivitiesSection from "./components/ActivitiesSection";
import CompetitionSection from "./components/CompetitionSection";
import FeatureSection from "./components/FeatureSection";
import MapSection from "./components/MapSection";
import DirectorySection from "./components/DirectorySection";
import Footer from "./components/Footer";

export default function HomePage() {
  return (
    <div className="relative">
      <Navbar />
      <main>
        <HeroSection />
        <FestivalDescSection />
        <SeaGreenSection />
        <PartnersSection />
        <ActivitiesSection />
        <CompetitionSection />
        <FeatureSection />
        <MapSection />
        <DirectorySection />
      </main>
      <Footer />
    </div>
  );
}
