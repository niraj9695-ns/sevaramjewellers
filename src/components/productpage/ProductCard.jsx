import { ShoppingCart } from "lucide-react";
import { useNavigate } from "react-router-dom";
import "./ProductCard.css";

function ProductCard({ product }) {
  const navigate = useNavigate();

  const handleNavigate = () => {
    navigate(`/product/${product.id}`);
  };

  return (
    <div className="pc-card" onClick={handleNavigate}>
      <div className="pc-image-container">
        <img src={product.image_url} alt={product.name} className="pc-image" />
      </div>

      <div className="pc-info">
        <p className="pc-price">₹{product.price.toFixed(2)}</p>
        <h3 className="pc-name">{product.name}</h3>

        <button
          className="pc-button pc-desktop-button"
          onClick={handleNavigate}
        >
          Choose options
        </button>

        <button
          className="pc-button pc-mobile-button"
          onClick={(e) => {
            e.stopPropagation();
            // add to cart logic later
          }}
        >
          <ShoppingCart size={18} />
          Add to cart
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
