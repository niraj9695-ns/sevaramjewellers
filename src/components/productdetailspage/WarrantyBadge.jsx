import { Check } from "lucide-react";
import "./WarrantyBadge.css";

function WarrantyBadge() {
  return (
    <div className="warranty-badge">
      <Check size={16} className="warranty-check" />
      <div className="warranty-content">
        <strong>6 Months Warranty</strong>
        <p>Valid only on products displaying this warranty badge</p>
      </div>
    </div>
  );
}

export default WarrantyBadge;
