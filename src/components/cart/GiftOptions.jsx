import { MessageCircle, Gift } from "lucide-react";
import "./GiftOptions.css";

function GiftOptions() {
  return (
    <div className="gift-options">
      <button className="gift-option-btn">
        <MessageCircle size={20} />
        <span>Send thought to your loved ones</span>
      </button>
      <button className="gift-option-btn">
        <Gift size={20} />
        <span>Add a gift hamper</span>
      </button>
    </div>
  );
}

export default GiftOptions;
