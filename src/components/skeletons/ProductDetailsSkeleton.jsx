import "./ProductDetailsSkeleton.css";

function ProductDetailsSkeleton() {
  return (
    <div className="product-details-page">
      <div className="container skeleton-container">
        {/* Gallery Skeleton */}
        <div className="gallery-section">
          <div className="skeleton-image main" />
          <div className="skeleton-thumbnails">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="skeleton-image thumb" />
            ))}
          </div>
        </div>

        {/* Info Skeleton */}
        <div className="info-section">
          <div className="skeleton-text price" />
          <div className="skeleton-text title" />
          <div className="skeleton-text meta" />

          <div className="skeleton-row">
            <div className="skeleton-button" />
            <div className="skeleton-button" />
          </div>

          <div className="skeleton-text block" />
          <div className="skeleton-text block" />
        </div>
      </div>
    </div>
  );
}

export default ProductDetailsSkeleton;
