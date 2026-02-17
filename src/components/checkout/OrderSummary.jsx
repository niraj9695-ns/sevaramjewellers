import "./OrderSummary.css";

export default function OrderSummary({
  subtotal = 0,
  gst = 0,
  discount = 0,
  shipping = 0,
  total = 0,
}) {
  return (
    <div className="order-summary">
      <h2 className="order-title">Order Summary</h2>

      <div className="summary-rows">
        {/* Subtotal */}
        <div className="summary-row">
          <span>Subtotal</span>
          <span>₹{Number(subtotal).toLocaleString("en-IN")}</span>
        </div>

        {/* GST */}
        <div className="summary-row">
          <span>GST</span>
          <span>₹{Number(gst).toLocaleString("en-IN")}</span>
        </div>

        {/* Discount */}
        {discount > 0 && (
          <div className="summary-row discount">
            <span>Discount</span>
            <span>-₹{Number(discount).toLocaleString("en-IN")}</span>
          </div>
        )}

        {/* Shipping */}
        <div className="summary-row">
          <span>Shipping</span>
          <span>
            {shipping === 0
              ? "FREE"
              : `₹${Number(shipping).toLocaleString("en-IN")}`}
          </span>
        </div>

        {/* Total */}
        <div className="summary-total">
          <span>Total</span>
          <span>₹{Number(total).toLocaleString("en-IN")}</span>
        </div>
      </div>

      {/* <p className="prepaid-note">
        Extra 5% off on prepaid orders
      </p> */}
    </div>
  );
}
