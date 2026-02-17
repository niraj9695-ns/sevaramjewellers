
import { useEffect, useState } from "react";
import axios from "axios";
import { ArrowLeft, Package, Truck, CreditCard } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import "./MyOrders.css";

export default function MyOrders({ onBack }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchOrders();
  }, []);

  function getToken() {
  return localStorage.getItem("token");
}

  const fetchOrders = async () => {
    try {
      const res = await axios.get(
        "https://www.sevaramjewellers.com/sevaramjwellers/api/my-orders",
        {
           headers: {
        "Content-Type": "application/json",
        "x-authorization": getToken(),
      },
        }
      );

      setOrders(res.data.data || []);
    } catch (err) {
      console.error(err);
      setError("Failed to load orders");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="my-orders">
      <button className="ls-back-btn" onClick={onBack}>
        <ArrowLeft size={18} /> Back
      </button>

      <h2 className="my-orders-title">My Orders</h2>

      {loading && <p className="state-text">Loading your orders...</p>}
      {error && <p className="state-text error">{error}</p>}

      {!loading && orders.length === 0 && (
        <div className="my-orders-empty">
          <Package size={48} />
          <p>You haven't placed any orders yet.</p>
        </div>
      )}

      <div className="orders-list">
        <AnimatePresence>
          {orders.map((order) => (
            <motion.div
              key={order.id}
              className="order-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              <div className="order-header">
                <div>
                  <h4>Order #{order.order_number}</h4>
                  <span>{new Date(order.created_at).toDateString()}</span>
                </div>

                <span className={`status ${order.order_status}`}>
                  {order.order_status}
                </span>
              </div>

              {order.items.map((item) => (
                <div className="order-item" key={item.id}>
                  <div className="item-info">
                    <h5>{item.product.product_name}</h5>
                    <p>Qty: {item.quantity}</p>
                  </div>
                  <div className="item-price">₹{item.total}</div>
                </div>
              ))}

              <div className="order-footer">
                <div className="meta">
                  <CreditCard size={16} /> {order.payment_method}
                </div>
                <div className="meta">
                  <Truck size={16} /> {order.tracking_number || "Processing"}
                </div>
                <div className="total">Total: ₹{order.total}</div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
