import { useEffect, useState } from "react";
import axios from "axios";
import WishlistItem from "../components/wishlist/WishlistItem";
import "./WishlistPage.css";
import WishlistSkeleton from "../components/skeletons/WishlistSkeleton";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const WISHLIST_API = "https://sevaramjewellers.com/sevaramjwellers/api/wishlist";

function WishlistPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");

  const fetchWishlist = async () => {
    try {
      setLoading(true);

      const res = await axios.get(WISHLIST_API, {
        headers: {
          "X-Authorization": token,
        },
      });

      setItems(res?.data?.data || []);
    } catch (err) {
      toast.error("Failed to load wishlist");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWishlist();
  }, []);

  const handleRemove = async (productId) => {
    try {
      await axios.delete(`${WISHLIST_API}/${productId}`, {
        headers: {
          "X-Authorization": token,
        },
      });

      toast.success("Removed from wishlist");
      fetchWishlist();
    } catch {
      toast.error("Failed to remove item");
    }
  };

  const handleMoveToCart = async (productId) => {
    try {
      await axios.post(
        "https://sevaramjewellers.com/sevaramjwellers/api/cart",
        { product_id: productId, quantity: 1 },
        {
          headers: {
            "X-Authorization": token,
          },
        }
      );

      toast.success("Moved to cart");
      handleRemove(productId);
    } catch {
      toast.error("Failed to move to cart");
    }
  };

  if (loading) {
    return <WishlistSkeleton />;
  }

  return (
    <div className="wishlist-page">
      <h1 className="wishlist-title">My Wishlist ({items.length})</h1>

      <div className="wishlist-list">
        {items.length === 0 ? (
          <p className="wishlist-empty">Your wishlist is empty</p>
        ) : (
          items.map((item) => (
            <WishlistItem
              key={item.id}
              item={item}
              onRemove={handleRemove}
              onMoveToCart={handleMoveToCart}
            />
          ))
        )}
      </div>

      <ToastContainer position="bottom-right" />
    </div>
  );
}

export default WishlistPage;
