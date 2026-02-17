import { useState, useEffect } from "react";
import axios from "axios";
import { Share2, Heart, Gift } from "lucide-react";

import SetSelector from "./SetSelector";
import QuantitySelector from "./QuantitySelector";
import WarrantyBadge from "./WarrantyBadge";
import SavingsSection from "./SavingsSection";
import ReviewCarousel from "./ReviewCarousel";
import TrustBadges from "./TrustBadges";
import ProductDetails from "./ProductDetails";
import ShippingDetails from "./ShippingDetails";
import PairsWellWith from "./PairsWellWith";
import "./ProductInfo.css";

const CART_URL = "https://www.sevaramjewellers.com/sevaramjwellers/api/cart";
const WISHLIST_URL = "https://www.sevaramjewellers.com/sevaramjwellers/api/wishlist";

function ProductInfo({ product }) {
  const [selectedSet, setSelectedSet] = useState("1 Pcs");
  const [quantity, setQuantity] = useState(1);
  const [addGiftBox, setAddGiftBox] = useState(false);

  const [addingToCart, setAddingToCart] = useState(false);
  const [wishlistLoading, setWishlistLoading] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [error, setError] = useState(null);

  const { id, product_name, sku, base_price, stock_quantity, attributes } =
    product;

  /* ---------------- LOAD WISHLIST STATE ---------------- */
  useEffect(() => {
    const storedWishlist = JSON.parse(localStorage.getItem("wishlist") || "[]");
    setIsWishlisted(storedWishlist.includes(id));
  }, [id]);

  /* ---------------- ADD TO CART ---------------- */
  const handleAddToCart = async () => {
    try {
      setAddingToCart(true);
      setError(null);

      const token = localStorage.getItem("token");
      if (!token) {
        setError("Please login to add items to cart");
        return;
      }

      await axios.post(
        CART_URL,
        { product_id: id, quantity },
        {
          headers: {
            "X-Authorization": token,
            "Content-Type": "application/json",
          },
        }
      );

      alert("Product added to cart");
    } catch (err) {
      console.error(err);
      setError("Failed to add product to cart. Please try again.");
    } finally {
      setAddingToCart(false);
    }
  };

  /* ---------------- WISHLIST ---------------- */
  const handleWishlist = async () => {
    try {
      if (wishlistLoading) return;

      const token = localStorage.getItem("token");
      if (!token) {
        setError("Please login to use wishlist");
        return;
      }

      setWishlistLoading(true);

      await axios.post(
        WISHLIST_URL,
        { product_id: id },
        {
          headers: {
            "X-Authorization": token,
            "Content-Type": "application/json",
          },
        }
      );

      // ✅ Update local wishlist state
      const storedWishlist = JSON.parse(
        localStorage.getItem("wishlist") || "[]"
      );

      if (!storedWishlist.includes(id)) {
        storedWishlist.push(id);
      }

      localStorage.setItem("wishlist", JSON.stringify(storedWishlist));
      setIsWishlisted(true);
    } catch (err) {
      console.error("Wishlist failed", err);
      setError("Failed to add to wishlist");
    } finally {
      setWishlistLoading(false);
    }
  };

  return (
    <div className="product-info">
      {/* ---------- HEADER ---------- */}
      <div className="product-header">
        <div className="price-section">
          <h1 className="price">₹{Number(base_price).toFixed(2)}</h1>

          <div className="action-icons">
            <button className="icon-button">
              <Share2 size={20} />
            </button>

            {/* ❤️ Wishlist */}
            <button
              className="icon-button wishlist-btn"
              onClick={handleWishlist}
              disabled={wishlistLoading}
            >
              <Heart
                size={20}
                className={isWishlisted ? "wishlisted" : ""}
                fill={isWishlisted ? "#ec4899" : "none"}
                stroke={isWishlisted ? "#ec4899" : "currentColor"}
              />
            </button>
          </div>
        </div>

        <h2 className="product-title">{product_name}</h2>

        <div className="product-meta">
          <p className="material">
            MADE WITH {attributes?.metal_type?.toUpperCase()}
          </p>
          <p className="sku">{sku}</p>
        </div>
      </div>

      {/* ---------- OPTIONS ---------- */}
      <div className="product-options">
        <div className="option-group">
          <label>Sets</label>
          <SetSelector
            sets={["1 Pcs", "2 Pcs", "Combo"]}
            selectedSet={selectedSet}
            onSetChange={setSelectedSet}
          />
        </div>

        <div className="option-group">
          <label>Quantity</label>
          <QuantitySelector
            quantity={quantity}
            onIncrease={() => setQuantity(quantity + 1)}
            onDecrease={() => quantity > 1 && setQuantity(quantity - 1)}
          />
        </div>

        <div className="gift-box-option">
          <input
            type="checkbox"
            id="giftBox"
            checked={addGiftBox}
            onChange={(e) => setAddGiftBox(e.target.checked)}
          />
          <label htmlFor="giftBox">
            <Gift size={20} />
            Add gift box to your Order
          </label>
        </div>
      </div>

      {/* ---------- ACTION BUTTONS ---------- */}
      <div className="action-buttons">
        <button
          className="btn btn-secondary"
          disabled={stock_quantity === 0 || addingToCart}
          onClick={handleAddToCart}
        >
          {addingToCart ? "Adding..." : "Add to cart"}
        </button>

        <button className="btn btn-primary" disabled={stock_quantity === 0}>
          Buy Now
        </button>
      </div>

      {error && <p className="cart-error">{error}</p>}

      {/* ---------- EXTRA SECTIONS ---------- */}
      <WarrantyBadge />
      <SavingsSection />
      <ReviewCarousel />
      <TrustBadges />
      <ProductDetails attributes={attributes} />
      <ShippingDetails />
      <PairsWellWith productId={id} />
    </div>
  );
}

export default ProductInfo;
