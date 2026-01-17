import { Eye, ChevronLeft, ChevronRight } from "lucide-react";
import "./UpgradeSection.css";

function UpgradeSection({ products }) {
  return (
    <div className="upgrade-section">
      <h3 className="upgrade-title">Upgrade your gift with luxury</h3>

      <div className="upgrade-products">
        {products.map((product) => (
          <div key={product.id} className="upgrade-product">
            <img
              src={product.image}
              alt={product.name}
              className="upgrade-product-image"
            />
            <div className="upgrade-product-info">
              <h4 className="upgrade-product-name">{product.name}</h4>
              <p className="upgrade-product-price">
                ₹{product.price.toLocaleString("en-IN")}
              </p>
            </div>
            <button className="upgrade-view-btn">
              <Eye size={20} />
            </button>
          </div>
        ))}
      </div>

      <div className="upgrade-nav">
        <button className="upgrade-nav-btn">
          <ChevronLeft size={20} />
        </button>
        <button className="upgrade-nav-btn">
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
}

export default UpgradeSection;
