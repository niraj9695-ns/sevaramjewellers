import "./WishlistSkeleton.css";

function WishlistSkeleton() {
  return (
    <div className="wishlist-page">
      <h1 className="wishlist-title">My Wishlist</h1>

      <div className="wishlist-list">
        {[1, 2, 3].map((i) => (
          <div key={i} className="wishlist-skeleton-item">
            {/* Image */}
            <div className="wishlist-skeleton-img skeleton" />

            {/* Info */}
            <div className="wishlist-skeleton-info">
              <div className="wishlist-skeleton-line lg skeleton" />
              <div className="wishlist-skeleton-line sm skeleton" />

              <div className="wishlist-skeleton-actions">
                <div className="wishlist-skeleton-btn skeleton" />
                <div className="wishlist-skeleton-btn skeleton" />
              </div>
            </div>

            {/* Remove icon */}
            <div className="wishlist-skeleton-icon skeleton" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default WishlistSkeleton;
