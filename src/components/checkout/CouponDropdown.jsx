import { useState, useEffect } from "react";
import { ChevronDown, Tag } from "lucide-react";
import axios from "axios";
import "./CouponDropdown.css";

// 🔁 Replace with your API URL
const COUPON_API_URL =
  "https://www.sevaramjewellers.com/sevaramjwellers/api/available-coupons"; // <-- change this

export default function CouponDropdown({ onSelectCoupon }) {
  const [isOpen, setIsOpen] = useState(false);
  const [coupons, setCoupons] = useState([]);
  const [loading, setLoading] = useState(false);

  // 👉 Fetch coupons
  useEffect(() => {
    const fetchCoupons = async () => {
      try {
        setLoading(true);

        const token = localStorage.getItem("token"); 
        // OR wherever you store token

        const response = await axios.get(COUPON_API_URL, {
          headers: {
            "x-authorization": token,
          },
        });

        if (response.data?.status) {
          setCoupons(response.data.data);
        }
      } catch (error) {
        console.error("Failed to fetch coupons", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCoupons();
  }, []);

  const handleSelectCoupon = (code) => {
    onSelectCoupon(code);
    setIsOpen(false);
  };

  // 👉 Helper to format discount
  const formatDiscount = (coupon) => {
    if (coupon.type === "percent") {
      return `${coupon.value}%`;
    }
    if (coupon.type === "flat") {
      return `₹${coupon.value}`;
    }
    return "";
  };

  return (
    <div className="checkout-coupon-dropdown">
  <button
    onClick={() => setIsOpen((prev) => !prev)}
    className="checkout-coupon-toggle"
  >
    <span className="checkout-coupon-toggle-text">
      See available coupons
    </span>

    <ChevronDown
      size={16}
      className={`checkout-coupon-chevron ${
        isOpen ? "checkout-coupon-chevron-rotate" : ""
      }`}
    />
  </button>

  {/* MENU ALWAYS RENDERED */}
  <div
    className={`checkout-coupon-menu ${
      isOpen ? "checkout-coupon-menu-open" : ""
    }`}
  >
    {loading && (
      <p className="checkout-coupon-loading">
        Loading coupons...
      </p>
    )}

    {!loading && coupons.length === 0 && (
      <p className="checkout-coupon-loading">
        No coupons available
      </p>
    )}

    {!loading &&
      coupons.map((coupon) => (
        <button
          key={coupon.id}
          className="checkout-coupon-item"
          onClick={() => handleSelectCoupon(coupon.code)}
        >
          <div className="checkout-coupon-left">
            <Tag
              size={14}
              className="checkout-coupon-tag-icon"
            />

            <div>
              <p className="checkout-coupon-code">
                {coupon.code}
              </p>

              <p className="checkout-coupon-desc">
                {coupon.description ||
                  `Get ${formatDiscount(
                    coupon
                  )} off on orders above ₹${coupon.min_amount}`}
              </p>

              <p className="checkout-coupon-min">
                Min ₹{coupon.min_amount}
              </p>
            </div>
          </div>

          <span className="checkout-coupon-discount">
            {formatDiscount(coupon)}
          </span>
        </button>
      ))}
  </div>
</div>

  );
}
