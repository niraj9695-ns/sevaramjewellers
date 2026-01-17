import { Minus, Plus } from "lucide-react";
import "./QuantityControl.css";

function QuantityControl({ quantity, onIncrease, onDecrease }) {
  return (
    <div className="quantity-control">
      <button
        className="quantity-btn"
        onClick={onDecrease}
        disabled={quantity <= 1}
      >
        <Minus size={16} />
      </button>
      <span className="quantity-value">{quantity}</span>
      <button className="quantity-btn" onClick={onIncrease}>
        <Plus size={16} />
      </button>
    </div>
  );
}

export default QuantityControl;
