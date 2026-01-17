import { ChevronRight } from "lucide-react";
import "./CartSummary.css";

function CartSummary({ subtotal }) {
  return (
    <div className="cart-summary">
      <div className="cart-summary-row">
        <span className="cart-summary-label">Subtotal</span>
        <span className="cart-summary-value">
          ₹{subtotal.toLocaleString("en-IN")}
        </span>
      </div>

      <button className="checkout-btn">
        <span>Checkout</span>
        <ChevronRight size={20} />
      </button>

      <button className="international-btn">For International</button>

      <p className="extra-offer">Extra 5% off on prepaid orders</p>
    </div>
  );
}

export default CartSummary;
