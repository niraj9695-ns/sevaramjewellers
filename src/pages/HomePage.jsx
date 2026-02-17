import HeroSection from "../components/homepage/BannerSlider";
import CategoryCarousel from "../components/homepage/CategoryCarousel";
import LuxurySection from "../components/homepage/LuxurySection";
import PriceRangeSection from "../components/homepage/PriceRangeSection";
import CollectionBanner from "../components/homepage/CollectionBanner";
import NewArrival from "../components/homepage/NewArrival";

import "./HomePage.css";

function HomePage() {
  return (
    <div className="homepage">
      <HeroSection />
      <CategoryCarousel />
      {/* <LuxurySection /> */}
      <PriceRangeSection />
      <NewArrival />
      <CollectionBanner />
    </div>
  );
}

export default HomePage;
