import { ChevronDown } from "lucide-react";
import { useState } from "react";
import "./ShippingDetails.css";

function ShippingDetails() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="accordion-section">
      <button className="accordion-header" onClick={() => setIsOpen(!isOpen)}>
        <span>Shipping Details</span>
        <ChevronDown
          size={20}
          className={`accordion-icon ${isOpen ? "open" : ""}`}
        />
      </button>
      {isOpen && (
        <div className="accordion-content">
          <ul>
            <li>
              <strong>Express Shipping:</strong> Available on all orders 5-7
              days across India.
            </li>
            <li>
              <strong>Return Policy:</strong> No questions asked returns within
              15 days of delivery.
            </li>
            <li>
              <strong>Product Warranty:</strong> 15-day warranty against
              manufacturing defects.
            </li>
            <li>
              <strong>International Shipping:</strong> We ship to over 20
              countries worldwide.
            </li>
          </ul>
        </div>
      )}
    </div>
  );
}

export default ShippingDetails;
