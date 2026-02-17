import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { ChevronRight, Tag, CheckCircle, AlertCircle } from "lucide-react";
import "./CartSummary.css";

const APPLY_COUPON_API =
  "https://www.sevaramjewellers.com/sevaramjwellers/api/cart/apply-coupon";

function CartSummary({ subtotal }) {
  const [coupon, setCoupon] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);
  const [status, setStatus] = useState(null); // success | error

  const [discount, setDiscount] = useState(0);
  const [finalTotal, setFinalTotal] = useState(subtotal);

  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  // ================================
  // APPLY COUPON
  // ================================
  const applyCoupon = async () => {
    if (!coupon.trim()) {
      setStatus("error");
      setMessage("Please enter coupon code");
      return;
    }

    if (!token) {
      setStatus("error");
      setMessage("Please login to apply coupon");
      return;
    }

    try {
      setLoading(true);
      setMessage(null);

      const res = await axios.post(
        APPLY_COUPON_API,
        { code: coupon.trim() },
        {
          headers: {
            "X-Authorization": token,
          },
        }
      );

      /**
       * Example backend response:
       * {
       *  discount: 250,
       *  finalAmount: 2750,
       *  message: "Coupon applied successfully"
       * }
       */

      setDiscount(res.data.discount || 0);
      setFinalTotal(res.data.finalAmount || subtotal);

      setStatus("success");
      setMessage(res.data.message || "Coupon applied successfully");
    } catch (err) {
      setDiscount(0);
      setFinalTotal(subtotal);

      setStatus("error");
      setMessage(
        err?.response?.data?.message || "Invalid or expired coupon"
      );
    } finally {
      setLoading(false);
    }
  };

  // ================================
  // CHECKOUT
  // ================================
  const handleCheckout = () => {
    navigate("/checkout");
  };

  return (
    <div className="cart-summary">

      {/* 🎟️ Coupon Section */}
      <div className="coupon-box">
        <div className="coupon-header">
          <Tag size={16} />
          <span>Have a coupon?</span>
        </div>

        <div className="coupon-input-row">
          <input
            type="text"
            placeholder="Enter coupon code"
            value={coupon}
            onChange={(e) => setCoupon(e.target.value.toUpperCase())}
            disabled={loading}
          />

          <button onClick={applyCoupon} disabled={loading}>
            {loading ? "Applying..." : "Apply"}
          </button>
        </div>

        {message && (
          <div className={`coupon-message ${status}`}>
            {status === "success" ? (
              <CheckCircle size={14} />
            ) : (
              <AlertCircle size={14} />
            )}
            <span>{message}</span>
          </div>
        )}
      </div>

      {/* 💰 Subtotal */}
      <div className="cart-summary-row">
        <span>Subtotal</span>
        <span>₹{subtotal.toLocaleString("en-IN")}</span>
      </div>

      {/* 💸 Discount */}
      {discount > 0 && (
        <div className="cart-summary-row discount">
          <span>Discount</span>
          <span>- ₹{discount.toLocaleString("en-IN")}</span>
        </div>
      )}

      {/* 🧾 Final Total */}
      <div className="cart-summary-row total">
        <span>Total</span>
        <span>₹{finalTotal.toLocaleString("en-IN")}</span>
      </div>

      <button className="checkout-btn" onClick={handleCheckout}>
        <span>Checkout</span>
        <ChevronRight size={20} />
      </button>

      <button className="international-btn">For International</button>

      <p className="extra-offer">
        Proceed to checkout to see all available offers
      </p>

    </div>
  );
}

export default CartSummary;
