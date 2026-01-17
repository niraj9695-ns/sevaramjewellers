import { Trash2 } from "lucide-react";
import QuantityControl from "./QuantityControl";
import "./CartItem.css";

function CartItem({ item, onUpdateQuantity, onRemove }) {
  const handleIncrease = () => {
    onUpdateQuantity(item.id, item.quantity + 1);
  };

  const handleDecrease = () => {
    if (item.quantity > 1) {
      onUpdateQuantity(item.id, item.quantity - 1);
    }
  };

  const handleRemove = () => {
    onRemove(item.id);
  };

  return (
    <div className="cart-item">
      <img src={item.image} alt={item.name} className="cart-item-image" />

      <div className="cart-item-details">
        <h3 className="cart-item-name">{item.name}</h3>

        <div className="cart-item-pricing">
          {item.originalPrice && (
            <span className="cart-item-original-price">
              ₹{item.originalPrice.toLocaleString("en-IN")}
            </span>
          )}
          <span className="cart-item-price">
            ₹{item.price.toLocaleString("en-IN")}
          </span>
        </div>

        <div className="cart-item-actions">
          <QuantityControl
            quantity={item.quantity}
            onIncrease={handleIncrease}
            onDecrease={handleDecrease}
          />

          <button className="cart-item-remove" onClick={handleRemove}>
            <Trash2 size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default CartItem;
