import { ChevronDown } from "lucide-react";
import { useState } from "react";
import "./ProductDetails.css";

function ProductDetails() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="accordion-section">
      <button className="accordion-header" onClick={() => setIsOpen(!isOpen)}>
        <span>Product Details</span>
        <ChevronDown
          size={20}
          className={`accordion-icon ${isOpen ? "open" : ""}`}
        />
      </button>
      {isOpen && (
        <div className="accordion-content">
          <ul>
            <li>
              <strong>Material:</strong> Sterling Silver
            </li>
            <li>
              <strong>Finish:</strong> Gold Polish
            </li>
            <li>
              <strong>Stone:</strong> Pearl
            </li>
            <li>
              <strong>Warranty:</strong> 6 Months
            </li>
            <li>
              <strong>Care:</strong> Keep away from perfumes and water
            </li>
          </ul>
        </div>
      )}
    </div>
  );
}

export default ProductDetails;
