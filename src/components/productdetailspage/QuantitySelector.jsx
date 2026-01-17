import { Minus, Plus } from "lucide-react";
import "./QuantitySelector.css";

function QuantitySelector({ quantity, onDecrease, onIncrease }) {
  return (
    <div className="quantity-selector">
      <button onClick={onDecrease} disabled={quantity <= 1}>
        <Minus size={16} />
      </button>
      <input type="text" value={quantity} readOnly />
      <button onClick={onIncrease}>
        <Plus size={16} />
      </button>
    </div>
  );
}

export default QuantitySelector;
