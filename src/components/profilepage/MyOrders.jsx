import "./MyOrders.css";
import { ArrowLeft } from "lucide-react";

export default function MyOrders({ onBack }) {
  return (
    <div className="my-orders">
      <button className="ls-back-btn" onClick={onBack}>
        <ArrowLeft size={18} /> Back
      </button>
      <h2 className="my-orders-title">My Orders</h2>

      <div className="my-orders-empty">
        <p>You haven't placed any orders yet.</p>
      </div>
    </div>
  );
}
