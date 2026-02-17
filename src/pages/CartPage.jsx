import { useEffect, useState, useCallback } from "react";
import axios from "axios";
import { X } from "lucide-react";

import GiftOptions from "../components/cart/GiftOptions";
import CartItem from "../components/cart/CartItem";
import UpgradeSection from "../components/cart/UpgradeSection";
import CartSummary from "../components/cart/CartSummary";
import CartSkeleton from "../components/skeletons/CartSkeleton";

import "./CartPage.css";
import { useCart } from "../context/CartContext";

const CART_API =
  "https://www.sevaramjewellers.com/sevaramjwellers/api/cart";

const PLACEHOLDER_IMG = "/no-image.png";

const upgradeProducts = [
  {
    id: 101,
    name: "Silver Flower Pendant",
    price: 399,
    image:
      "https://images.pexels.com/photos/1458766/pexels-photo-1458766.jpeg?auto=compress&cs=tinysrgb&w=400",
  },
  {
    id: 102,
    name: "Gold Plated Chain",
    price: 599,
    image:
      "https://images.pexels.com/photos/1472669/pexels-photo-1472669.jpeg?auto=compress&cs=tinysrgb&w=400",
  },
  
];

function CartPage() {
  const [cartItems, setCartItems] = useState([]);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const token = localStorage.getItem("token");
  const { setCartCount } = useCart();

  /* ================= FETCH CART ================= */
  const fetchCart = useCallback(async () => {
    try {
      setLoading(true);

      const res = await axios.get(CART_API, {
        headers: {
          "X-Authorization": token,
        },
      });

      const items = res?.data?.data?.items || [];
      const summaryData = res?.data?.data?.summary || null;

      // update header cart count
      const totalQty = items.reduce(
        (sum, item) => sum + item.quantity,
        0
      );
      setCartCount(totalQty);

      const mappedItems = items.map((item) => {
        // ✅ IMAGE FIX (IMPORTANT)
        const image =
          item.product_image || // best & full URL
          (item.product?.images?.[0]?.image_path
            ? `https://www.sevaramjewellers.com/sevaramjwellers/${item.product.images[0].image_path}`
            : PLACEHOLDER_IMG);

        return {
          id: item.id,
          productId: item.product_id,
          name: item.product?.product_name || "Unnamed Product",
          price: Number(item.price),
          quantity: item.quantity,
          image,
          stock: item.product?.stock_quantity ?? 0,
          itemTotal: item.item_total,
        };
      });

      setCartItems(mappedItems);
      setSummary(summaryData);
    } catch (err) {
      console.error("Failed to fetch cart", err);
      setError("Failed to load cart");
    } finally {
      setLoading(false);
    }
  }, [token, setCartCount]);

  /* ================= INITIAL LOAD ================= */
  useEffect(() => {
    if (token) fetchCart();
    else {
      setError("Please login to view cart");
      setLoading(false);
    }
  }, [token, fetchCart]);

  /* ================= UPDATE QUANTITY ================= */
  const handleUpdateQuantity = async (cartItemId, newQuantity) => {
    if (newQuantity < 1) return;

    setCartItems((items) =>
      items.map((item) =>
        item.id === cartItemId
          ? { ...item, quantity: newQuantity }
          : item
      )
    );

    try {
      await axios.put(
        `${CART_API}/${cartItemId}`,
        { quantity: newQuantity },
        {
          headers: {
            "X-Authorization": token,
          },
        }
      );

      fetchCart();
    } catch (err) {
      console.error("Update quantity failed", err);
      fetchCart();
    }
  };

  /* ================= REMOVE ITEM ================= */
  const handleRemoveItem = async (cartItemId) => {
    setCartItems((items) =>
      items.filter((i) => i.id !== cartItemId)
    );

    try {
      await axios.delete(`${CART_API}/${cartItemId}`, {
        headers: {
          "X-Authorization": token,
        },
      });

      fetchCart();
    } catch (err) {
      console.error("Remove item failed", err);
      fetchCart();
    }
  };
  

  /* ================= UI STATES ================= */
  if (loading) return <CartSkeleton />;
  if (error) return <p style={{ padding: 40 }}>{error}</p>;

  return (
    <div className="cart-page">
      <div className="cart-container">
        <div className="cart-header">
          <h1 className="cart-title">Your cart</h1>
          {/* <button className="cart-close-btn">
            <X size={24} />
          </button> */}
        </div>

        <div className="cart-content">
          <div className="cart-main">
            {/* <GiftOptions /> */}

            <div className="cart-items-header">
              <span>PRODUCT</span>
              <span className="cart-items-header-total">TOTAL</span>
            </div>

            <div className="cart-items">
              {cartItems.length === 0 ? (
                <p>Your cart is empty</p>
              ) : (
                cartItems.map((item) => (
                  <CartItem
                    key={item.id}
                    item={item}
                    onUpdateQuantity={handleUpdateQuantity}
                    onRemove={handleRemoveItem}
                  />
                ))
              )}
            </div>

            <UpgradeSection products={upgradeProducts} />
          </div>

          <div className="cart-sidebar">
            <CartSummary
              subtotal={summary?.subtotal ?? 0}
              gst={summary?.gst ?? 0}
              discount={summary?.discount ?? 0}
              total={summary?.total ?? 0}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default CartPage;
