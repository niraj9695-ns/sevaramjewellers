import { useEffect, useState, useRef } from "react";
import axios from "axios";
import "./BannerSlider.css";

const API_URL =
  "https://sevaramjewellers.com/sevaramjwellers/api/admin/banners";

const SLIDE_INTERVAL = 4000;

const BannerSlider = () => {
  const [banners, setBanners] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const intervalRef = useRef(null);

  // Fetch banners
  useEffect(() => {
    const fetchBanners = async () => {
      try {
        const res = await axios.get(API_URL);

        if (res.data?.status) {
          const activeSortedBanners = res.data.data.data
            .filter((banner) => banner.is_active === 1)
            .sort((a, b) => a.position - b.position);

          setBanners(activeSortedBanners);
        }
      } catch (error) {
        console.error("Error fetching banners:", error);
      }
    };

    fetchBanners();
  }, []);

  // Auto slide
  useEffect(() => {
    if (!banners.length) return;

    intervalRef.current = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % banners.length);
    }, SLIDE_INTERVAL);

    return () => clearInterval(intervalRef.current);
  }, [banners]);

  if (!banners.length) return null;

  return (
    <div className="banner-slider">
      <div
        className="banner-track"
        style={{
          transform: `translateX(-${currentIndex * 100}%)`,
        }}
      >
        {banners.map((banner) => (
          <a
            key={banner.id}
            href={banner.link}
            className="banner-slide"
          >
            <img
              src={banner.image_url}   // ✅ FIX HERE
              alt={banner.title}
              loading="lazy"
            />
          </a>
        ))}
      </div>

      {/* Dots */}
      <div className="banner-dots">
        {banners.map((_, index) => (
          <span
            key={index}
            className={`dot ${index === currentIndex ? "active" : ""}`}
            onClick={() => setCurrentIndex(index)}
          />
        ))}
      </div>
    </div>
  );
};

export default BannerSlider;
