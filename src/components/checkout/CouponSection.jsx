import { useState } from "react";
import { Tag, X } from "lucide-react";

import CouponDropdown from "./CouponDropdown";
import SuccessAnimation from "./SuccessAnimation";

import "./CouponSection.css";

export default function CouponSection({
  onApplyCoupon,
  appliedCoupon,
  onRemoveCoupon,
  cartTotal
}) {
  const [couponCode, setCouponCode] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  const handleApply = async () => {
    if (!couponCode.trim()) return;

    setIsLoading(true);
    setMessage("");

    try {
      const result = await onApplyCoupon(couponCode.toUpperCase());
      setMessage(result.message);

      if (result.success) {
        setCouponCode("");
        setSuccessMessage(result.message);
        setShowSuccess(true);
      }
    } catch (error) {
      setMessage("Failed to apply coupon");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectCoupon = (code) => {
    setCouponCode(code);
  };

  const handleRemove = () => {
    onRemoveCoupon();
    setMessage("");
  };

  return (
    <>
      {showSuccess && (
        <SuccessAnimation
          message={successMessage}
          onComplete={() => setShowSuccess(false)}
        />
      )}

      <div className="coupon-section">
        <div className="coupon-header">
          <Tag size={20} />
          <h3>Have a coupon?</h3>
        </div>

        {appliedCoupon ? (
          <div className="coupon-applied">
            <p>Coupon Applied: {appliedCoupon}</p>
            <button onClick={handleRemove}>
              <X size={18} />
            </button>
          </div>
        ) : (
          <div className="coupon-input-area">
            <CouponDropdown
  onSelectCoupon={handleSelectCoupon}
  cartTotal={cartTotal}
/>


            <div className="coupon-input-row">
              <input
                type="text"
                placeholder="Or enter coupon code"
                value={couponCode}
                onChange={(e) =>
                  setCouponCode(e.target.value.toUpperCase())
                }
              />
              <button
                onClick={handleApply}
                disabled={isLoading || !couponCode.trim()}
              >
                {isLoading ? "Applying..." : "Apply"}
              </button>
            </div>

            {message && (
              <p
                className={`coupon-message ${
                  message.includes("success") ||
                  message.includes("applied")
                    ? "success"
                    : "error"
                }`}
              >
                {message}
              </p>
            )}
          </div>
        )}
      </div>
    </>
  );
}
