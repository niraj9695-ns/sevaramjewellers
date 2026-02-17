import { Trash2, ShoppingCart, HeartOff } from "lucide-react";
import "./WishlistItem.css";

import PLACEHOLDER_IMG from "../../assets/images/placeholder-product.png";

function WishlistItem({ item, onRemove, onMoveToCart }) {
  const product = item.product;

  // ✅ IMAGE SELECTION LOGIC
  const image =
    product?.images?.[0]?.image_url ||
    (product?.images?.[0]?.image_path
      ? `https://www.sevaramjewellers.com/${product.images[0].image_path}`
      : PLACEHOLDER_IMG);

  return (
    <div className="wishlist-item">
      <img
        src={image}
        alt={product.product_name}
        className="wishlist-img"
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = PLACEHOLDER_IMG;
        }}
      />

      <div className="wishlist-info">
        <h3 className="wishlist-name">{product.product_name}</h3>

        <p className="wishlist-price">₹{product.base_price}</p>

        <div className="wishlist-actions">
          <button
            className="btn-primary"
            onClick={() => onMoveToCart(product.id)}
          >
            <ShoppingCart size={16} /> Move to Cart
          </button>

          <button
            className="btn-secondary"
            onClick={() => onRemove(product.id)}
          >
            <Trash2 size={16} /> Remove
          </button>
        </div>
      </div>

      <button
        className="wishlist-delete"
        onClick={() => onRemove(product.id)}
        aria-label="Remove"
      >
        <HeartOff size={20} />
      </button>
    </div>
  );
}

export default WishlistItem;
