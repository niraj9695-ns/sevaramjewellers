import { useEffect, useState, useRef } from "react";
import axios from "axios";
import "./BannerSlider.css";

const API_URL = "https://sevaramjewellers.com/api/admin/banners";
const BASE_IMAGE_URL = "https://sevaramjewellers.com/";
const SLIDE_INTERVAL = 4000;

const BannerSlider = () => {
  const [banners, setBanners] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const intervalRef = useRef(null);

  useEffect(() => {
    axios.get(API_URL).then((res) => {
      if (res.data?.status) {
        const sortedActiveBanners = res.data.data.data
          .filter((b) => b.is_active === 1)
          .sort((a, b) => a.position - b.position);

        setBanners(sortedActiveBanners);
      }
    });
  }, []);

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
          <a key={banner.id} href={banner.link} className="banner-slide">
            <img
              src={`${BASE_IMAGE_URL}${banner.image}`}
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
