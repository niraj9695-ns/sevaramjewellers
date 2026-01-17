import "./CartSkeleton.css";

function CartSkeleton() {
  return (
    <div className="cart-page">
      <div className="cart-container">
        <div className="cart-content">
          {/* LEFT SIDE */}
          <div className="cart-main">
            <div className="skeleton-box skeleton-gift" />

            <div className="skeleton-item">
              <div className="skeleton-img" />
              <div className="skeleton-info">
                <div className="skeleton-line lg" />
                <div className="skeleton-line sm" />
                <div className="skeleton-qty" />
              </div>
            </div>

            <div className="skeleton-item">
              <div className="skeleton-img" />
              <div className="skeleton-info">
                <div className="skeleton-line lg" />
                <div className="skeleton-line sm" />
                <div className="skeleton-qty" />
              </div>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="cart-sidebar">
            <div className="skeleton-summary">
              <div className="skeleton-line md" />
              <div className="skeleton-line md" />
              <div className="skeleton-btn" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CartSkeleton;
