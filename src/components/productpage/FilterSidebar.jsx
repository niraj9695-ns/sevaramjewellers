import { useState } from "react";
import { ChevronDown, ChevronUp, X } from "lucide-react";
import "./FilterSidebar.css";

function FilterSidebar({ filters, onFilterChange, productCounts }) {
  const [expanded, setExpanded] = useState({
    availability: true,
    price: false,
    productType: false,
  });

  const toggle = (key) => {
    setExpanded((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const hasFilters = filters.availability || filters.priceRange;

  return (
    <aside className="plp-filter">
      <div className="plp-filter-header">
        <h2>Filter</h2>
        {hasFilters && (
          <button
            className="plp-filter-clear"
            onClick={() => {
              onFilterChange("availability", null);
              onFilterChange("priceRange", null);
            }}
          >
            Remove all
          </button>
        )}
      </div>

      {hasFilters && (
        <div className="plp-filter-active">
          {filters.availability && (
            <div className="plp-filter-pill">
              <span>
                Availability:{" "}
                {filters.availability === "in_stock"
                  ? "In stock"
                  : "Out of stock"}
              </span>
              <button onClick={() => onFilterChange("availability", null)}>
                <X size={14} />
              </button>
            </div>
          )}

          {filters.priceRange && (
            <div className="plp-filter-pill">
              <span>
                ₹{filters.priceRange.min} – ₹{filters.priceRange.max}
              </span>
              <button onClick={() => onFilterChange("priceRange", null)}>
                <X size={14} />
              </button>
            </div>
          )}
        </div>
      )}

      {/* Availability */}
      <div className="plp-filter-section">
        <button
          className="plp-filter-section-header"
          onClick={() => toggle("availability")}
        >
          <span>
            Availability ({productCounts.inStock + productCounts.outOfStock})
          </span>
          {expanded.availability ? <ChevronUp /> : <ChevronDown />}
        </button>

        {expanded.availability && (
          <div className="plp-filter-section-content">
            <label className="plp-filter-checkbox">
              <input
                type="checkbox"
                checked={filters.availability === "in_stock"}
                onChange={(e) =>
                  onFilterChange(
                    "availability",
                    e.target.checked ? "in_stock" : null
                  )
                }
              />
              <span>In stock ({productCounts.inStock})</span>
            </label>

            <label className="plp-filter-checkbox">
              <input
                type="checkbox"
                checked={filters.availability === "out_of_stock"}
                onChange={(e) =>
                  onFilterChange(
                    "availability",
                    e.target.checked ? "out_of_stock" : null
                  )
                }
              />
              <span>Out of stock ({productCounts.outOfStock})</span>
            </label>
          </div>
        )}
      </div>

      {/* Price */}
      <div className="plp-filter-section">
        <button
          className="plp-filter-section-header"
          onClick={() => toggle("price")}
        >
          <span>Price</span>
          {expanded.price ? <ChevronUp /> : <ChevronDown />}
        </button>

        {expanded.price && (
          <div className="plp-filter-section-content">
            <label className="plp-filter-checkbox">
              <input
                type="checkbox"
                onChange={(e) =>
                  onFilterChange(
                    "priceRange",
                    e.target.checked ? { min: 0, max: 500 } : null
                  )
                }
              />
              <span>₹0 – ₹500</span>
            </label>

            <label className="plp-filter-checkbox">
              <input
                type="checkbox"
                onChange={(e) =>
                  onFilterChange(
                    "priceRange",
                    e.target.checked ? { min: 500, max: 1000 } : null
                  )
                }
              />
              <span>₹500 – ₹1000</span>
            </label>
          </div>
        )}
      </div>
    </aside>
  );
}

export default FilterSidebar;
