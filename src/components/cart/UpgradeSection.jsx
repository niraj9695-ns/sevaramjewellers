import { useEffect, useState, useRef } from "react";
import axios from "axios";
import { Eye, ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import "./UpgradeSection.css";
import placeholderImage from "../../assets/images/placeholder-product.png";

const API_URL =
  "https://www.sevaramjewellers.com/sevaramjwellers/api/collections/Special Offer Collection/products";

const BASE_DOMAIN = "https://www.sevaramjewellers.com/sevaramjwellers/";

function UpgradeSection() {
  const [products, setProducts] = useState([]);
  const [startIndex, setStartIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  const ITEMS_PER_VIEW = 2;
  const AUTO_SLIDE_INTERVAL = 4000;

  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  // ✅ Fetch products
  useEffect(() => {
    axios
      .get(API_URL)
      .then((res) => {
        setProducts(res.data.products.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Special offers fetch error", err);
        setLoading(false);
      });
  }, []);

  // ✅ Auto slide
  useEffect(() => {
    if (!products.length) return;

    const timer = setInterval(() => {
      handleNext();
    }, AUTO_SLIDE_INTERVAL);

    return () => clearInterval(timer);
  }, [products, startIndex]);

  // 👉 Next
  const handleNext = () => {
    if (startIndex + ITEMS_PER_VIEW < products.length) {
      setStartIndex(startIndex + ITEMS_PER_VIEW);
    } else {
      setStartIndex(0); // loop back
    }
  };

  // 👈 Prev
  const handlePrev = () => {
    if (startIndex - ITEMS_PER_VIEW >= 0) {
      setStartIndex(startIndex - ITEMS_PER_VIEW);
    }
  };

  // 👉 Touch handlers
  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    touchEndX.current = e.changedTouches[0].clientX;
    handleSwipe();
  };

  const handleSwipe = () => {
    if (touchStartX.current - touchEndX.current > 50) {
      handleNext();
    }

    if (touchEndX.current - touchStartX.current > 50) {
      handlePrev();
    }
  };

  // ✅ Only two visible
  const visibleProducts = products.slice(
    startIndex,
    startIndex + ITEMS_PER_VIEW
  );

  return (
    <div
      className="upgrade-section"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <h3 className="upgrade-title">Special offers for you</h3>

      {/* Skeleton Loader */}
      {loading && (
        <div className="upgrade-products">
          {[1, 2].map((i) => (
            <div key={i} className="upgrade-product skeleton">
              <div className="skeleton-img" />
              <div className="skeleton-info">
                <div className="skeleton-line short" />
                <div className="skeleton-line" />
              </div>
            </div>
          ))}
        </div>
      )}

      {!loading && (
        <div
  className="upgrade-products animated"
  key={startIndex}
>

          {visibleProducts.map((product) => {
            const imageUrl =
              product?.images?.length > 0
                ? `${BASE_DOMAIN}${product.images[0].image_path}`
                : placeholderImage;

            return (
              <div key={product.id} className="upgrade-product">
                <img
                  src={imageUrl}
                  alt={product.product_name}
                  className="upgrade-product-image"
                  loading="lazy"
                  onError={(e) => {
                    e.target.src = placeholderImage;
                  }}
                />

                <div className="upgrade-product-info">
                  <h4 className="upgrade-product-name">
                    {product.product_name}
                  </h4>

                  <p className="upgrade-product-price">
                    ₹{Number(product.base_price).toLocaleString("en-IN")}
                  </p>
                </div>

                {/* 👁 View Product */}
                <Link
                  to={`/product/${product.id}`}
                  className="upgrade-view-btn"
                >
                  <Eye size={20} />
                </Link>
              </div>
            );
          })}
        </div>
      )}

      {/* Navigation */}
      {!loading && products.length > ITEMS_PER_VIEW && (
        <div className="upgrade-nav">
          <button className="upgrade-nav-btn" onClick={handlePrev}>
            <ChevronLeft size={20} />
          </button>

          <button className="upgrade-nav-btn" onClick={handleNext}>
            <ChevronRight size={20} />
          </button>
        </div>
      )}
    </div>
  );
}

export default UpgradeSection;
